import "./globals.css";
import ThemeRegistry from "./MuiSetup";

export const metadata = {
	title: "Dutchkar | Simplify expenses with ease",
	description: "Dutchkar | Simplify expenses with ease",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>
				<ThemeRegistry options={{ key: "mui" }}>{children}</ThemeRegistry>
			</body>
		</html>
	);
}
