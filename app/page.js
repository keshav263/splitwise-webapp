"use client";
import { Box, Stack, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import OutlinedButton from "./components/@mui/OutlinedButton";
import FilledButton from "./components/@mui/FilledButton";
import { useRouter } from "next/navigation";
import FilledButtonLink from "./components/@mui/FilledButtonLink";
import OutlinedButtonLink from "./components/@mui/OutlinedButtonLink";
import theme from "./theme/Theme";
import Header from "./components/Header";

const FeatureItem = ({ title, description, src, boxShadow }) => {
	return (
		<Stack
			sx={{
				width: { mobileXS: "95%", tablet: "25%" },
				mb: {
					mobileXS: 2,
					tablet: 2,
				},
				py: 12,
				pt: 18,
				px: 6,
				borderRadius: 4,
				boxSizing: "border-box",
				boxShadow: {
					mobileXS: " rgba(145, 158, 171, 0.16) -40px 40px 80px",
					tablet: boxShadow ? boxShadow : "none",
				},
			}}
			alignItems={{
				mobileXS: "center",
				tablet: "center",
			}}
		>
			<Box
				component="img"
				alt={title}
				src={src}
				sx={{
					height: 48,
					width: 48,
				}}
			></Box>

			<Typography
				variant="accent"
				component="p"
				fontSize={{ mobileXS: "1.2rem" }}
				fontWeight={700}
				my={2}
				mt={7}
				textAlign="center"
			>
				{title}
			</Typography>
			<Typography
				sx={{
					textAlign: {
						mobileXS: "center",
						tablet: "center",
					},
				}}
				variant="body2"
				color="#88888d"
			>
				{description}
			</Typography>
		</Stack>
	);
};

export default function Home() {
	const router = useRouter();
	return (
		<main style={{ background: theme.palette.background.dark }}>
			<Header />
			<Stack
				sx={{
					textAlign: "center",
					width: {
						mobileXS: "100%",
						tabletL: "60%",
					},
					mx: "auto",
					bgcolor: "background.dark",
				}}
				height={{
					tabletS: "60vh",
				}}
			>
				<Box sx={{ my: { mobileXS: 4 } }}>
					<Typography
						className={styles.gradientText}
						fontSize={{
							mobileXS: "2.5rem",
							tabletS: "3rem",
							tabletL: "3.5rem",
						}}
						fontWeight={700}
						variant="title"
					>
						<Typography
							fontSize={"inherit"}
							fontWeight={700}
							component="span"
							className={styles.gradientEffect}
						>
							Dutchkar,
						</Typography>{" "}
						Simplify Expenses
						<br /> with{" "}
						<Typography
							fontSize={"inherit"}
							fontWeight={700}
							component="span"
							className={styles.gradientEffect}
						>
							{" "}
							Ease.
						</Typography>
					</Typography>
				</Box>
				<Box
					my={1.5}
					sx={{
						width: { mobileXS: "90%", tabletS: "70%", tabletL: "60%" },
						alignSelf: "center",
					}}
				>
					<Typography variant="body1">
						Easily manage and split expenses with Dutchkar. Keep track of shared
						bills, and simplify your financial transactions with friends.
					</Typography>
				</Box>
				{/* <Stack
					direction={{ mobileXS: "column", tabletS: "row" }}
					alignSelf={"center"}
					gap={2}
					my={2}
				>
					<OutlinedButtonLink
						sx={{
							borderColor: "secondary.main",
							color: "secondary.main",
							px: { mobileXS: 6, tabletS: 4 },
						}}
						href="/login"
					>
						Get Started
					</OutlinedButtonLink>
					<FilledButtonLink
						sx={{ px: { mobileXS: 6, tabletS: 3 } }}
						href="/login"
					>
						Learn More
					</FilledButtonLink>
				</Stack> */}
			</Stack>
			<Stack alignItems="center" sx={{ bgcolor: "background.dark", py: 8 }}>
				<Typography variant="overline" color="secondary.main" fontWeight={700}>
					FEATURES
				</Typography>
				<Typography
					variant="title"
					textAlign="center"
					fontWeight={700}
					fontSize={{
						mobileXS: "2.5rem",
						tabletS: "3rem",
					}}
				>
					How Dutchkar <br /> helps you?
				</Typography>
				<Stack
					alignSelf="center"
					direction={{ mobileXS: "column", tablet: "row" }}
					gap={2}
					justifyContent="center"
					alignItems="center"
					my={4}
				>
					<FeatureItem
						description={
							"Split expenses and track shared bills effortlessly - All for free."
						}
						title={"Expense Sharing"}
						src="/expense-ic.webp"
					/>
					<FeatureItem
						description={
							"Dutchkar offers a user-friendly interface for managing expenses with friends. Enjoy financial transparency and hassle-free transactions."
						}
						title={"Simplified Transactions"}
						src="/transaction-ic.webp"
						boxShadow=" rgba(145, 158, 171, 0.16) -40px 40px 80px"
					/>
					<FeatureItem
						description={
							"Easily settle debts and balances with friends within the app."
						}
						title={"Debt Settlement"}
						src="/debt-ic.webp"
					/>
				</Stack>
			</Stack>
			<Stack
				sx={{
					bgcolor: "rgb(22, 28, 36)",
					alignItems: "center",
					py: 10,
				}}
			>
				<Typography
					variant="overline"
					color="primary.main"
					width={{ mobileXS: "90%" }}
					fontWeight={700}
					textAlign="center"
				>
					Elevate your experience
				</Typography>
				<Typography
					variant="accent"
					color="#fff"
					fontWeight={800}
					fontSize={{
						mobileXS: "2.5rem",
						tabletS: "3rem",
					}}
					my={2}
				>
					The whole nine yards
				</Typography>
				<Typography
					variant="body1"
					color="#888"
					my={2}
					width={{ mobileXS: "90%" }}
					textAlign="center"
				>
					Download now
				</Typography>
				<Box
					component="img"
					src="/phone-cover.png"
					width="50%"
					alt="User Interface of the Dockete Dashboard"
					sx={{ borderRadius: 4, my: 4 }}
				/>
			</Stack>
		</main>
	);
}
