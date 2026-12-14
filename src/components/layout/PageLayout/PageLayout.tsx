import type { ReactNode } from "react";
import clsx from "clsx";
import Header from "../../elements/Header/Header";
import styles from "./PageLayout.module.scss";

type PageLayoutProps = {
    headerType?: 'full' | 'minimal';
    children: ReactNode | ReactNode[];
    className?: string;
}

function PageLayout({headerType = 'full', children, className, ...props}: PageLayoutProps) {
    return (
        <>
            <Header type={headerType} />
            <main className={clsx(styles.base, className)} {...props}>
                {children}
            </main>
        </>
    );
}

export default PageLayout;