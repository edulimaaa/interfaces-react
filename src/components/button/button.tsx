interface ButtonProps {
    text: string
}



function ButtonComponent({ text }: ButtonProps) {
    return (
        <button >
            {text}
        </button>
    );
}

export default ButtonComponent;
