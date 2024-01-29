import "./globals.css";
import ThemeRegistry from "./MuiSetup";

export const metadata = {
	title: "Dutchkar - Simplify Expenses and Split Bills with Ease",
	description:
		"Manage and split expenses effortlessly with Dutchkar. Keep track of shared bills and simplify financial transactions with friends on this free and user-friendly platform.",
	applicationName: "Dutchkar",
	keywords: [
		"expense management",
		"bill splitting",
		"financial transactions",
		"friend expenses",
		"finance",
		"budgeting",
		"free",
	],
	authors: [{ name: "Aspirebels Private Limited" }], // Replace with the relevant author information
	openGraph: {
		title: "Dutchkar - Simplify Expenses and Split Bills with Ease",
		description:
			"Manage and split expenses effortlessly with Dutchkar. Keep track of shared bills and simplify financial transactions with friends on this free and user-friendly platform.",
		url: "https://www.dutchkar.com", // Replace with your actual website URL
		siteName: "Dutchkar",
		images: [
			{
				url: "https://www.dutchkar.com/logo.png", // Replace with your actual logo URL
				width: 1200,
				height: 630,
				alt: "Dutchkar",
			},
		],
		type: "website",
	},
	metadataBase: new URL("https://www.dutchkar.com"), // Replace with your actual website URL
};
export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<link rel="icon" href="/favicon.ico" />
			</head>
			<body>
				<ThemeRegistry options={{ key: "mui" }}>{children}</ThemeRegistry>
			</body>
		</html>
	);
}
