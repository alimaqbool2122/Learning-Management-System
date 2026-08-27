"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CaretDownIcon } from "@/components/svg/Icons";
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

const SearchableSelect = ({
  label,
  name,
  options = [],
  value,
  onChange,
  placeholder = "Select Option",
  searchPlaceholder = "Search...",
  emptyMessage = "No items found",
  error,
  register,
  requiredRule,
  className = "",
  textClassName = "text-gray-500",
  iconClassName = "text-gray-500",
}) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (optionValue) => {
    if (onChange) {
      onChange(optionValue);
    }
    setOpen(false);
  };

  return (
    <div>
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-normal text-gray-900 capitalize"
        >
          {label}
        </label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            type="button"
            className={`w-full h-11 text-base px-4 border border-[#E9EAF0] placeholder:text-sm! mt-1.5 outline-[#FF6636] justify-between text-left rounded-none bg-transparent hover:bg-transparent active:bg-transparent aria-expanded:bg-transparent ${className}`}
            role="combobox"
          >
            <span className={`text-sm font-normal truncate ${textClassName}`}>
              {value || placeholder}
            </span>
            <span
              className={`transition-transform duration-300 ${iconClassName} ${
                open ? "rotate-180" : "rotate-0"
              }`}
            >
              <CaretDownIcon />
            </span>
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-(--radix-popover-trigger-width) p-0">
          <Command className="max-h-55">
            <CommandInput placeholder={searchPlaceholder} />
            <div className="max-h-55 overflow-y-auto">
              <CommandList className="max-h-none overflow-visible">
                <CommandEmpty>{emptyMessage}</CommandEmpty>
                <CommandGroup>
                  {options.map((option, idx) => {
                    const itemValue =
                      typeof option === "object" ? option.value : option;
                    const itemLabel =
                      typeof option === "object" ? option.label : option;
                    return (
                      <CommandItem
                        key={idx}
                        value={itemLabel}
                        onSelect={() => handleSelect(itemValue)}
                      >
                        {itemLabel}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </CommandList>
            </div>
          </Command>
        </PopoverContent>
      </Popover>

      {register && name && (
        <input
          type="hidden"
          value={value || ""}
          {...register(name, requiredRule ? { required: requiredRule } : {})}
        />
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
};

export default SearchableSelect;
