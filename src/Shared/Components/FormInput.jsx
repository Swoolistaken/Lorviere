function FormInput({ label, required, optional, width, className, ...props }) {
  return (
    <div className={`flex flex-col ${width ? width : "w-full"} h-[56px]`}>
      <div>
        <span className="text-[14px] text-[#575757]" style={{ fontWeight: 600 }}>
          {label}
        </span>

        {required && (
          <span className="text-[12px] text-[#8B8B8B]"> required</span>
        )}

        {!required && optional && (
          <span className="text-[12px] text-[#8B8B8B]"> optional</span>
        )}
      </div>

      <input
        {...props}
        className={`h-[30px] border-[1px] border-[#8B8B8B] px-2 ml-[2px] ${className}`}
      />
    </div>
  );
}

export default FormInput;
