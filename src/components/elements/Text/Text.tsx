import styles from './Text.module.scss';
import clsx from 'clsx';

type TextProps = {
    as?: 'p' | 'span';
    fontFamily?: 'Inter' | 'Cormorant Garamond';
    size?: 'body' | 'small';
    weight?: 'regular' | 'semi-bold' | 'bold';
    italic?: boolean;
    transform?: 'none' | 'uppercase' | 'lowercase';
    className?: string;
    children?: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>;

function Text({as = 'p', fontFamily = 'Inter', size = 'body', weight = 'regular', italic = false, transform = 'none', className, children, ...rest}: TextProps) {
    const Tag = as;
    const fontFam = fontFamily.replace(' ', '-').toLowerCase();
    const fontWeight = weight.replace('-', '_');

    return (
        <Tag className={clsx(styles.base, styles[`ff__${fontFam}`], styles[`fsz__${size}`], styles[`fw__${fontWeight}`], italic && styles.fs__italic, styles[`tr__${transform}`], className)} {...rest}>
            {children}
        </Tag>
    );
}

export default Text;