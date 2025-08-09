interface InputProps {
  labelText?: string;
  id: string;
  type: string;
  placeholder?: string;
  className?: string;
}

function Input({labelText = '', id, type, placeholder, className = ''} : InputProps) {
    return (
        <div className={className}>
            <label htmlFor={id} >{labelText}</label>
            <input type={type} id={id} name={id} placeholder={placeholder}/>
        </div>
    );
}

export default Input;