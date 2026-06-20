import React from 'react'

const FilterSection = ({ title, options, selected, onChange }) => (
    <div className="mb-10">
        <h3 className="font-medium text-[#2c1e16] text-[12px] uppercase tracking-widest mb-5">{title}</h3>
        <div className="space-y-4">
            {options.map((option, idx) => (
                <label key={idx} className="flex items-center gap-4 cursor-pointer group">
                    <div className={`w-[18px] h-[18px] border flex items-center justify-center transition-colors rounded-sm ${selected.includes(option) ? 'bg-[#2c1e16] border-[#2c1e16]' : 'border-gray-300 group-hover:border-[#c48b59]'}`}>
                        {selected.includes(option) && <span className="w-2 h-2 bg-white rounded-sm"></span>}
                    </div>
                    <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={selected.includes(option)} 
                        onChange={() => onChange(title, option)} 
                    />
                    <span className="text-[14px] text-gray-600 group-hover:text-[#2c1e16] transition-colors">{option}</span>
                </label>
            ))}
        </div>
    </div>
);

const FilterSidebar = ({ filters, onFilterChange }) => {
  return (
    <div className="w-full md:w-[240px] flex-shrink-0 pr-8">
        <FilterSection 
            title="Roast Level" 
            options={['Light Roast', 'Medium Roast', 'Dark Roast']} 
            selected={filters['Roast Level'] || []}
            onChange={onFilterChange}
        />
        <FilterSection 
            title="Origin" 
            options={['Africa', 'Americas', 'Asia']} 
            selected={filters['Origin'] || []}
            onChange={onFilterChange}
        />
        <FilterSection 
            title="Flavor Notes" 
            options={['Fruity', 'Nutty', 'Chocolatey']} 
            selected={filters['Flavor Notes'] || []}
            onChange={onFilterChange}
        />
    </div>
  )
}

export default FilterSidebar