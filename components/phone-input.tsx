"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
} from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";
import { ChevronDown, Search } from "lucide-react";

// Common countries pinned to the top of the list
const PRIORITY: CountryCode[] = [
  "US", "GB", "CA", "AU", "AE", "SA", "PK", "IN", "DE", "FR",
];

function flag(code: CountryCode): string {
  return [...code.toUpperCase()]
    .map((c) => String.fromCodePoint(c.charCodeAt(0) - 65 + 0x1f1e6))
    .join("");
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
function countryLabel(code: CountryCode): string {
  return regionNames.of(code) ?? code;
}

interface PhoneInputProps {
  /** Called on every change. e164 is the full number (+15551234567) or "" if empty/invalid. */
  onChange: (e164: string, valid: boolean) => void;
  className?: string;
}

export function PhoneInput({ onChange, className }: PhoneInputProps) {
  const allCountries = useMemo(() => getCountries(), []);

  const sorted = useMemo(() => {
    const priority = PRIORITY.filter((c) => allCountries.includes(c));
    const rest = allCountries
      .filter((c) => !PRIORITY.includes(c))
      .sort((a, b) => countryLabel(a).localeCompare(countryLabel(b)));
    return [...priority, ...rest];
  }, [allCountries]);

  const priorityCount = PRIORITY.filter((c) => allCountries.includes(c)).length;

  const [country, setCountry] = useState<CountryCode>("US");
  const [localNumber, setLocalNumber] = useState("");
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Auto-detect country from IP on mount
  useEffect(() => {
    fetch("https://api.country.is/")
      .then((r) => r.json())
      .then((d) => {
        const code = (d.country as string)?.toUpperCase() as CountryCode;
        if (code && allCountries.includes(code)) setCountry(code);
      })
      .catch(() => {/* fall back to US */});
  }, [allCountries]);

  // Close dropdown on outside click/tap
  useEffect(() => {
    if (!dropdownOpen) return;
    function handler(e: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [dropdownOpen]);

  // Focus search when dropdown opens
  useEffect(() => {
    if (dropdownOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSearch("");
      setTimeout(() => searchRef.current?.focus(), 0);
    }
  }, [dropdownOpen]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (c) =>
        countryLabel(c).toLowerCase().includes(q) ||
        getCountryCallingCode(c).includes(q) ||
        c.toLowerCase().includes(q)
    );
  }, [sorted, search]);

  function validate(c: CountryCode, local: string) {
    if (!local.trim()) {
      setError(null);
      onChange("", true);
      return;
    }
    const digits = local.replace(/\D/g, "");
    const e164 = `+${getCountryCallingCode(c)}${digits}`;
    try {
      const valid = isValidPhoneNumber(e164, c);
      setError(valid ? null : "Invalid number for selected country");
      onChange(valid ? e164 : "", valid);
    } catch {
      setError("Invalid phone number");
      onChange("", false);
    }
  }

  function handleLocalChange(raw: string) {
    const cleaned = raw.replace(/[^0-9\s\-().]/g, "");
    setLocalNumber(cleaned);
    if (touched) validate(country, cleaned);
    else onChange("", true);
  }

  function handleBlur() {
    if (!localNumber.trim()) return; // leave pristine if empty
    setTouched(true);
    validate(country, localNumber);
  }

  function selectCountry(c: CountryCode) {
    setCountry(c);
    setDropdownOpen(false);
    if (touched && localNumber.trim()) validate(c, localNumber);
  }

  const dialCode = getCountryCallingCode(country);

  return (
    <div ref={containerRef} className={`relative ${className ?? ""}`}>
      <div className="flex items-stretch min-h-[52px]">
        {/* Country selector button */}
        <button
          type="button"
          aria-expanded={dropdownOpen}
          aria-haspopup="listbox"
          aria-label={`Country code: ${countryLabel(country)} +${dialCode}`}
          onClick={() => setDropdownOpen((o) => !o)}
          className="flex items-center gap-1.5 px-3 border-r border-[#8F928B] bg-transparent hover:bg-[#8F928B]/10 transition-colors shrink-0"
        >
          <span className="text-base leading-none">{flag(country)}</span>
          <span className="mono text-[10px] font-bold">+{dialCode}</span>
          <ChevronDown
            className={`size-3 text-[#8F928B] transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Local number input */}
        <input
          type="tel"
          value={localNumber}
          onChange={(e) => handleLocalChange(e.target.value)}
          onBlur={handleBlur}
          autoComplete="tel-national"
          placeholder="555 000 0000"
          className="flex-1 px-4 pb-3 pt-1 bg-transparent text-sm font-bold tracking-wide outline-none placeholder:text-[#8F928B] placeholder:font-normal"
        />
      </div>

      {/* Inline error */}
      {touched && error && (
        <p className="px-4 pb-2 mono text-[9px] text-red-600 tracking-wide">
          {error}
        </p>
      )}

      {/* Country dropdown */}
      {dropdownOpen && (
        <div className="absolute top-full left-0 z-[200] w-72 bg-white border border-[#8F928B] shadow-2xl mt-px">
          {/* Search */}
          <div className="sticky top-0 bg-white border-b border-[#8F928B] p-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 size-3 text-[#8F928B]" />
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country..."
                className="w-full pl-6 py-1.5 text-[10px] bg-[#F7F7F7] border border-[#8F928B] outline-none normal-case placeholder:text-[#8F928B]"
              />
            </div>
          </div>

          {/* Country list */}
          <ul role="listbox" aria-label="Country codes" className="max-h-52 overflow-y-auto">
            {filtered.map((c, i) => (
              <li key={c}>
                {/* Separator between priority and alphabetical */}
                {!search && i === priorityCount && (
                  <div className="border-t border-[#8F928B]/40 mx-2 my-0.5" aria-hidden />
                )}
                <button
                  type="button"
                  role="option"
                  aria-selected={c === country}
                  onClick={() => selectCountry(c)}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-[#F7F7F7] transition-colors ${
                    c === country ? "bg-[#F7F7F7] font-bold" : ""
                  }`}
                >
                  <span className="text-base leading-none shrink-0">{flag(c)}</span>
                  <span className="flex-1 text-[10px] normal-case truncate">{countryLabel(c)}</span>
                  <span className="mono text-[9px] text-[#8F928B] shrink-0">
                    +{getCountryCallingCode(c)}
                  </span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-4 text-[10px] text-[#8F928B] text-center normal-case">
                No countries found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
