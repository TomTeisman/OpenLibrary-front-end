import type { ReactNode } from "react";
import Header from "../../elements/Header/Header";

type PageLayoutProps = {
    children: ReactNode | ReactNode[];
}

function PageLayout({children}: PageLayoutProps) {
    return (
        <main>
            <Header />
            {children}
        </main>
    );
}

export default PageLayout;