"use client";

import { Montserrat, Raleway, Open_Sans } from "next/font/google";
import createTheme from "@mui/material/styles/createTheme";
import responsiveFontSizes from "@mui/material/styles/responsiveFontSizes";

const montserrat = Montserrat({ subsets: ["latin"] });
const raleway = Raleway({ subsets: ["latin"] });
const open_sans = Open_Sans({ subsets: ["latin"] });

let t = createTheme({
	typography: {
		fontFamily: open_sans.style.fontFamily,
		title: {
			fontFamily: montserrat.style.fontFamily,
			fontSize: "1.2rem",
			color: "#fff",
		},
		accent: {
			fontFamily: raleway.style.fontFamily,
			color: "#fff",
		},
		body1: {
			color: "#fff",
		},
		body2: {
			color: "#fff",
		},
		overline: {
			color: "#fff",
		},
	},
	breakpoints: {
		values: {
			xs: 0,
			sm: 600,
			md: 768,
			lg: 1280,
			xl: 1920,
			mobileXS: 0,
			mobileS: 320,
			mobileM: 375,
			mobileL: 425,
			tabletS: 585,
			tablet: 768,
			tabletL: 1024,
			laptopL: 1440,
			desktop: 2560,
		},
		height: {
			xs: 0,
			sm: 500,
			md: 700,
			lg: 900,
		},
	},
	palette: {
		primary: {
			main: "#5BBFA1",
			contrastText: "#fff",
			light: "#ebf0f7",
		},
		tertiary: {
			main: "#62C1A2",
			contrastText: "#fff",
		},
		dark: {
			main: "#182c25",
			contrastText: "#fff",
		},
		secondary: {
			main: "#EDF9F7",
			contrastText: "#303030",
		},
		common: {
			main: "#303030",
			contrastText: "#fff",
		},
		background: {
			grey: "#FAF8F8",
			dark: "#212225",
		},
		success: {
			main: "#3A7F5D",
			background: "#EAF6F0",
		},
		pending: {
			main: "#A84E20",
			background: "#FCF2E7",
		},
		failure: {
			main: "#A53224",
			background: "#FBEAE8",
		},
	},
});

const theme = responsiveFontSizes(t);

theme.typography.h4 = {
	fontSize: "1.5rem",
	fontWeight: "400",
	[theme.breakpoints.up("md")]: {
		fontSize: "2rem",
	},
};

export default theme;
