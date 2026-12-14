import clsx from "clsx";
import styles from "./Button.module.scss";

type ButtonProps = {
    color?: 'red' | 'white' | 'black';
    icon?: 'plus' | 'bin' | 'pencil';
    width?: 'full' | 'hug';
    type?: 'button' | 'submit' | 'reset';
    children: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>

function Button({color = 'red', width = 'hug', type = 'button', children, ...props}: ButtonProps) {
    return (
        <button 
            className={clsx(styles.base, styles[`color__${color}`], styles[`width__${width}`])}
            type={type}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button;