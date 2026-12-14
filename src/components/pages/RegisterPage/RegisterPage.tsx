import { Navigate, NavLink, replace, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";
import PageLayout from "../../layout/PageLayout/PageLayout";
import Section from "../../elements/Section/Section";
import styles from "./RegisterPage.module.scss";
import Text from "../../elements/Text/Text";
import Heading from "../../elements/Heading/Heading";
import Input from "../../elements/Input/Input";
import Button from "../../elements/Button/Button";
import Flex from "../../layout/Flex/Flex";
import { useState } from "react";

function RegisterPage() {
    const { user, loading } = useAuth();
    const [inputs, setInputs] = useState<Record<string, string>>({});
    const [error, setError] = useState('');
    const navigate = useNavigate();

    function handleChange(event: any) {
        const name = event.target.name;
        const value = event.target.value;

        setInputs(values => ({...values, [name]: value}));
    }

    function validatePasswordLength() {
        if (inputs.password.length < 8) {
            setError("Password should contain at least 8 characters.");
            return false;
        }

        return true;
    }

    async function handleSubmit(event: any) {
        event.preventDefault();
        setError('');

        if (!validatePasswordLength()) return;

        const response = await fetch('http://127.0.0.1:8080/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(inputs)
        })

        if (response.status !== 201) {
            setError('Something went wrong');
        }

        navigate('/', { replace: true });
    }
    
    if (loading) return "loading...";
    if (user) return <Navigate to={"/"} replace />;

    return (
        <PageLayout className={styles.base} headerType="minimal">
            <Section className={styles.welcome_section}>
                <Text className={styles.eyebrow} size={'small'} weight={"bold"} transform={"uppercase"}>Your reading life</Text>
                <Heading className={styles.page_title} as={"h1"} size={"display-xl"} >Create your account.</Heading>
                <Text className={styles.introduction} size={"body"}>Create room for you books, your notes<br />
                and the stories still to come.</Text>

                {error ? <Text className={styles.error} size={"body"}>{error}</Text> : <></>}
            </Section>

            <form className={styles.form} onSubmit={handleSubmit}>
                <Input label="Your name" type="text" name="name" id="name" autoComplete="on" placeholder="First and last name" onChange={handleChange} />
                <Input label="Email address" type="email" name="email" id="email" autoComplete="on" placeholder="you@example.com" onChange={handleChange} />
                <Flex direction="column" gap={'.5rem'}>
                    <Input label="Password" type="password" name="password" id="password" autoComplete="on" placeholder="Create a password" onChange={handleChange} />
                    <Text className={styles.input_note} size={"small"}>Use at least 8 characters.</Text>
                </Flex>
                <Button type="submit">Create account</Button>
            </form>

            <Text className={styles.introduction} size={"body"}>Already have an account? <NavLink className={styles.login} to={"/login"}>Log in</NavLink></Text>

            <hr className={styles.seperator} />

            <Heading className={styles.quote} as={"h3"} size={"display-small"} fontFamily={"Cormorant Garamond"}>A quite place for your reading life.</Heading>
        </PageLayout>
    )
}

export default RegisterPage;