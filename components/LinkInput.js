const LinkInput = ({ link, onChange }) => {
    function handleChange(e) {
        onChange(link.id, e.target.name, e.target.value)
    }

    return (
        <div className="link1 flex flex-col sm:flex-row gap-3 w-full">
            <div className="relative flex-1">
                <input 
                    onChange={handleChange} 
                    value={link.linkText} 
                    placeholder="Link Label (e.g. Portfolio)" 
                    className="w-full bg-slate-900/80 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-sm px-4 h-11 rounded-xl outline-none transition-all duration-200 focus:border-amber-500/80 focus:ring-2 focus:ring-amber-500/20 hover:border-slate-600" 
                    name="linkText" 
                    type="text" 
                />
            </div>
            
            <div className="relative flex-1">
                <input 
                    onChange={handleChange} 
                    value={link.linkUrl} 
                    placeholder="URL (e.g. https://...)" 
                    className="w-full bg-slate-900/80 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-sm px-4 h-11 rounded-xl outline-none transition-all duration-200 focus:border-amber-500/80 focus:ring-2 focus:ring-amber-500/20 hover:border-slate-600" 
                    name="linkUrl" 
                    type="text" 
                />
            </div>
        </div>
    )
}

export default LinkInput;