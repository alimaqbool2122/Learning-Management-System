"use client";
import { createContext, useContext, useMemo, useState } from "react";
import * as BasePhoneInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandInput,
  CommandList,
  CommandEmpty,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { GlobeIcon } from "lucide-react";

const PhoneInputContext = createContext({
  variant: "default",
  popupClassName: undefined,
  scrollAreaClassName: undefined,
});

function PhoneInput({
  className,
  variant,
  popupClassName,
  scrollAreaClassName,
  onChange,
  value,
  ...props
}) {
  const phoneInputSize = variant || "default";
  return (
    <PhoneInputContext.Provider
      value={{ variant: phoneInputSize, popupClassName, scrollAreaClassName }}
    >
      <BasePhoneInput.default
        className={cn(
          "flex",
          props["aria-invalid"] &&
            "[&_*[data-slot=combobox-trigger]]:border-destructive [&_*[data-slot=combobox-trigger]]:ring-destructive/50",
          className,
        )}
        flagComponent={FlagComponent}
        countrySelectComponent={CountrySelect}
        inputComponent={InputComponent}
        smartCaret={false}
        value={value || undefined}
        onChange={(value) => onChange?.(value || "")}
        {...props}
      />
    </PhoneInputContext.Provider>
  );
}

function InputComponent({ className, ...props }) {
  const { variant } = useContext(PhoneInputContext);

  return (
    <Input
      className={cn(
        "rounded-s-none focus:z-1",
        variant === "sm" && "h-7",
        variant === "lg" && "h-9",
        className,
      )}
      {...props}
    />
  );
}

function CountrySelect({
  disabled,
  value: selectedCountry,
  options: countryList,
  onChange,
}) {
  const { variant } = useContext(PhoneInputContext);
  const [open, setOpen] = useState(false);

  const selectedItem = useMemo(() => {
    return countryList.find((c) => c.value === selectedCountry);
  }, [countryList, selectedCountry]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size={variant}
          type="button"
          className={cn(
            "rounded-s-lg flex gap-1.5 rounded-e-none border-e-0 px-2.5 h-11 justify-between items-center hover:bg-transparent focus:z-10 rounded-none",
            disabled && "opacity-50",
          )}
          disabled={disabled}
        >
          <FlagComponent
            country={selectedCountry}
            countryName={selectedItem?.label || selectedCountry}
          />
          <span className="text-xs text-gray-500 font-medium">
            {selectedCountry
              ? `+${BasePhoneInput.getCountryCallingCode(selectedCountry)}`
              : ""}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0" align="start">
        <Command className="max-h-55">
          <CommandInput placeholder="Search country or code..." />
          <div className="max-h-40 overflow-y-auto">
            <CommandList className="max-h-none overflow-visible">
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                {countryList.map((item) => {
                  if (!item.value) return null;
                  const code = BasePhoneInput.getCountryCallingCode(item.value);
                  return (
                    <CommandItem
                      key={item.value}
                      value={`${item.label} +${code}`}
                      onSelect={() => {
                        onChange(item.value);
                        setOpen(false);
                      }}
                      className="flex items-center gap-2 px-2 py-1.5 text-sm cursor-pointer"
                    >
                      <FlagComponent
                        country={item.value}
                        countryName={item.label}
                      />
                      <span className="flex-1 text-sm text-gray-900 truncate">
                        {item.label}
                      </span>
                      <span className="text-gray-400 text-xs shrink-0">
                        +{code}
                      </span>
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </div>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function FlagComponent({ country, countryName }) {
  const Flag = flags[country];

  return (
    <span className="flex h-4 w-4 items-center justify-center [&_svg:not([class*='size-'])]:size-full! [&_svg:not([class*='size-'])]:rounded-[5px]">
      {Flag ? (
        <Flag title={countryName} />
      ) : (
        <GlobeIcon className="size-5 opacity-60" />
      )}
    </span>
  );
}

export { PhoneInput };
