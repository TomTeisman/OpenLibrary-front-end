import type { ReactElement } from 'react';

type SectionProps = {
    className?: string;
    children: ReactElement | ReactElement[];
}

function Section({className, children}: SectionProps) {
    return (
        <section className={className}>
            {children}
        </section>
    );
}

export default Section;