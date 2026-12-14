import Flex from "../../layout/Flex/Flex";
import styles from "./Input.module.scss";

type InputProps = {
    label?: string;
    name: string;
    id: string;
} & React.InputHTMLAttributes<HTMLInputElement>

function Input({ label = '', type = 'text', name, id, value, ...props}: InputProps) {

    if (label) {
        return (
            <Flex direction="column" gap=".5rem">
                <label className={styles.label} htmlFor={id}>{label}</label>
                <input className={styles.base} type={type} name={name} id={id} value={value} {...props} />
            </Flex>
        )
    } else {
        return (
            <input className={styles.base} type={type} name={name} id={id} value={value} {...props} />
        );
    }
}

export default Input;