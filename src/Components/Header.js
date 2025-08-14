import React from 'react';
import {
    AppBar,
    Container,
    createTheme,
    MenuItem,
    Select,
    styled,
    ThemeProvider,
    Toolbar,
    Typography
} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {CryptoState} from "../CryptoContext";
const Title = styled(Typography)(({ theme }) => ({
    flex: 1,
    color: "orange",
    fontFamily: "Roboto",
    fontWeight: "bold",
    cursor: "pointer",
}));

const Header = () => {

    const navigate = useNavigate();

    const { currency, setCurrency } = CryptoState();

    console.log(currency);

    const darkTheme = createTheme({
        palette: {
            mode: 'dark',
            primary: {
                main: "#fff",
            }
        },
    });

    return (
        <ThemeProvider theme={darkTheme}>
        <AppBar color='transparent' position='static'>
            <Container>
                <Toolbar>
                    <Title onClick={() => navigate('/')} variant='h5'>AVP Crypto Dashboard</Title>

                    <Select variant='outlined'
                            style={{
                                width: 100,
                                height: 40,
                                marginRight: 15,
                    }}
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                    >
                        <MenuItem value={'USD'}>USD</MenuItem>
                        <MenuItem value={'EUR'}>EUR</MenuItem>
                        <MenuItem value={'UAH'}>UAH</MenuItem>
                    </Select>

                </Toolbar>
            </Container>
        </AppBar>
        </ThemeProvider>
    );
};

export default Header;