import Heading from '../elements/Heading/Heading';
import Logo from '../elements/Logo/Logo';
import Text from '../elements/Text/Text';
import PageLayout from '../layout/PageLayout/PageLayout';

function HomePage() {
    return (
        <PageLayout>
            <br />
            <br />
            <Heading as={'h1'} size={'display-large'} weight={'semi-bold'}>This is a test for a heading 1</Heading>
            <Heading as={'h2'} size={'display-medium'} weight={'regular'}>This is a test for a heading 2</Heading>
            <Heading as={'h3'} size={'display-small'} weight={'regular'}>This is a test for a heading 3</Heading>
            <Text>This is a test for a paragraph</Text>
            <Text size="small">This is a test for a small text</Text>

            <Logo />
        </PageLayout>
    );
}

export default HomePage;