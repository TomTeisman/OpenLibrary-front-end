import { Navigate, NavLink } from "react-router-dom";
import Heading from "../../elements/Heading/Heading";
import Input from "../../elements/Input/Input";
import Section from "../../elements/Section/Section";
import Text from "../../elements/Text/Text";
import PageLayout from "../../layout/PageLayout/PageLayout";
import styles from "./LoginPage.module.scss";
import Button from "../../elements/Button/Button";
import { useState } from "react";
import { useAuth } from "../../auth/AuthProvider";

function LoginPage() {
    const { user, loading, login } = useAuth();
    const [inputs, setInputs] = useState({});
    const [error, setError] = useState('');

    function handleChange(event: any) {
        const name = event.target.name;
        const value = event.target.value;

        setInputs(values => ({...values, [name]: value}))
    }

    async function handleSubmit(event: any) {
        event.preventDefault();

        const response = await fetch('http://127.0.0.1:8080/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(inputs)
        });

        if (response.status !== 200) {
            setError('Invalid email or password');
        }

        const data: { token: string } = await response.json();
        await login(data.token);        
    }

    if (loading) return "loading...";
    if (user) return <Navigate to={"/"} replace />;

    return (
        <PageLayout className={styles.base} headerType={'minimal'}>
            <Section className={styles.welcome_section}>
                <Text className={styles.eyebrow} size={"small"} weight={"bold"} transform={"uppercase"}>Your reading life</Text>
                <Heading className={styles.welcome_title} size={"display-xl"}>Welcome back.</Heading>
                <Text className={styles.introduction} size={"body"}>Log in to return to your books, your notes,<br />
                and your next great read.</Text>

                {error ? <Text className={styles.error} size={"body"}>{error}</Text> : <></>}
            </Section>

            <form className={styles.form} onSubmit={handleSubmit}>
                <Input label="Email address" type="email" name="email" id="email" autoComplete="on" placeholder="you@example.com" onChange={handleChange} />
                <Input label="Password" type="password" name="password" id="password" placeholder="Enter your password" onChange={handleChange} />
                <NavLink className={styles.forgot_password} to={"/login"}>Forgot password?</NavLink>
                <Button type="submit">Log in</Button>
            </form>

            <Text className={styles.introduction} size={"body"}>New to bookbase? <NavLink className={styles.create_account} to={"/register"}>Create an account</NavLink></Text>

            <hr className={styles.seperator} />

            <Heading className={styles.quote} as={"h3"} size={"display-small"} fontFamily={"Cormorant Garamond"}>A quite place for your reading life.</Heading>
        </PageLayout>
    )
}

export default LoginPage;