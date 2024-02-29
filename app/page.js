"use client";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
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
import LinkIcon from "@mui/icons-material/Link";
import DoneIcon from "@mui/icons-material/Done";
import Footer from "./components/Footer";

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
		<main style={{ background: "rgba(0,0,0,0.96)" }}>
			<Stack
				sx={{
					px: { mobileXS: 2, tabletL: 16 },
					backgroundImage: `linear-gradient(rgba(0,0,0,0.7),rgba(0,0,0,0.7)),url(/overlay_6.png)`,
					backgroundRepeat: "no-repeat",
					backgroundSize: "cover",
					bgcolor: "background.dark",
					backgroundPositionX: "50%",
					backgroundPositionY: "0%",
				}}
				minHeight={{
					tabletS: "100vh",
				}}
			>
				<Header />
				<Box
					sx={{
						py: { mobileXS: 4 },
						alignItems: "flex-start",
						width: { mobileXS: "100%", tablet: 500, tabletL: 850 },
					}}
				>
					<Typography
						fontSize={{
							mobileXS: "2rem",
							tabletS: "3rem",
							tabletL: "4rem",
						}}
						sx={{ textAlign: "left" }}
						variant="title"
						component="p"
					>
						Your
					</Typography>
					<Typography
						fontSize={{
							mobileXS: "2rem",
							tabletS: "3rem",
							tabletL: "5.5rem",
						}}
						fontWeight={700}
						variant="title"
						component="p"
					>
						gateway to
						<Typography
							color="primary.main"
							sx={{ bgcolor: "#000", px: 3, borderRadius: 4 }}
							fontSize="inherit"
							variant="title"
							component="span"
						>
							Free
						</Typography>{" "}
						,
					</Typography>
					<Typography
						fontSize={{
							mobileXS: "2rem",
							tabletS: "3rem",
							tabletL: "5.5rem",
						}}
						fontWeight={700}
						variant="title"
						component="p"
					>
						and simple
					</Typography>
					<Typography
						sx={{ textAlign: { mobileXS: "left", tablet: "right" } }}
						fontSize={{
							mobileXS: "2rem",
							tabletS: "3rem",
							tabletL: "4rem",
						}}
						variant="title"
						component="p"
					>
						expense tracking
					</Typography>
				</Box>
				<Stack
					direction={{ mobileXS: "column", tablet: "row" }}
					py={{ mobileXS: "4rem" }}
				>
					<Button
						sx={{
							boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
							WebkitBackdropFilter: "blur(3.5px)",
							backdropFilter: "blur(3.5px)",
							borderRadius: "10px",
							border: "1px solid rgba(255, 255, 255, 0.18)",
							textTransform: "capitalize",
							px: 6,
							py: 1,
							borderRadius: 18,
							color: "#fff",
							fontSize: 24,
						}}
						onClick={() => {
							try {
								const userAgent = window.navigator.userAgent.toLowerCase();
								const isAndroid = /android/.test(userAgent);
								const isIOS = /iphone|ipad|ipod/.test(userAgent);
								console.log(userAgent);
								if (isAndroid) {
									window.location.href =
										"market://details?id=com.breath_263.dutchkar";
								} else if (isIOS) {
									window.location.href =
										"itms-apps://apps.apple.com/in/app/dutchkar/id6478379391";
								} else {
									window.location.href =
										"https://play.google.com/store/apps/details?id=com.breath_263.dutchkar";
								}
							} catch (error) {
								console.log(error);
							}
						}}
					>
						Download Now
					</Button>
					<Typography
						variant="accent"
						sx={{
							ml: { mobileXS: 0, tablet: 14 },
							mt: { mobileXS: 3, tablet: 0 },
							width: { mobileXS: "100%", tablet: 600 },
							textAlign: { mobileXS: "center", tablet: "left" },
						}}
					>
						Download Dutchkar, your gateway to free and intuitive expense
						tracking. We redefine financial management with simplicity at its
						core, offering a stress-free experience.
						<br />
						<br />
						Dutchkar is where simplicity meets financial freedom. We invite you
						to streamline your expenses with ease, providing a hassle-free
						platform for managing your finances. Join us in simplifying the
						complexities of expense tracking and enjoy the freedom of intuitive
						financial management, all at no cost.
					</Typography>
				</Stack>
			</Stack>

			<Stack
				sx={{
					px: { mobileXS: 2, tabletL: 16 },

					py: { mobileXS: 4, tabletL: 8 },
					// backgroundPositionX: "50%",
					// backgroundPositionY: "0%",
					backgroundImage: `linear-gradient(rgba(0,0,0,0.7),rgba(0,0,0,0.7)),url(/overlay_6.png)`,
					backgroundRepeat: "no-repeat",
					backgroundSize: "cover",
					bgcolor: "background.dark",
					backgroundPositionX: "50%",
					backgroundPositionY: "0%",
				}}
			>
				<Typography
					fontSize={{
						mobileXS: "2rem",
						tabletS: "3rem",
					}}
					sx={{
						textAlign: { mobileXS: "center", tablet: "left" },
						opacity: 0.7,
					}}
					variant="title"
					component="p"
					fontWeight={700}
				>
					Dutchkar’s Vital Function
				</Typography>
				<Typography
					fontSize={{
						mobileXS: "2rem",
						tabletS: "3rem",
					}}
					sx={{
						textAlign: "center",
						mt: "2rem",
						position: "relative",
					}}
					variant="title"
					component="p"
					fontWeight={700}
				>
					Core Features
				</Typography>
				<Typography
					sx={{
						textAlign: "center",
						width: { mobileXS: "100%", tablet: "50%" },
						mx: "auto",
						mt: "2rem",
						opacity: 0.7,
					}}
					variant="accent"
					component="p"
				>
					Explore Dutchkar's essential features, from effortless bill splitting
					to seamless expense tracking, empowering your financial journey.
				</Typography>
				<Stack
					direction={{ mobileXS: "column", tablet: "row" }}
					justifyContent="space-between"
					sx={{ py: { mobileXS: 4 } }}
				>
					<Stack sx={{ width: 280, gap: 2 }}>
						<Typography
							fontSize={{
								mobileXS: "1.3rem",
							}}
							sx={{ textAlign: "left", mt: "2rem" }}
							variant="title"
							component="p"
							fontWeight={500}
						>
							Group Management and Simplified Debt:
						</Typography>
						<Stack direction="row" alignItems="center" gap={2}>
							<LinkIcon sx={{ color: "primary.main" }} />
							<Typography variant="body2">
								Add groups and friends effortlessly.
							</Typography>
						</Stack>
						<Stack direction="row" alignItems="center" gap={2}>
							<LinkIcon sx={{ color: "primary.main" }} />
							<Typography variant="body2">
								Split expenses and record debts seamlessly.
							</Typography>
						</Stack>
						<Stack direction="row" alignItems="center" gap={2}>
							<LinkIcon sx={{ color: "primary.main" }} />
							<Typography variant="body2">
								Equal or unequal splits for flexible transactions.
							</Typography>
						</Stack>
					</Stack>
					<Box
						component="img"
						src="/phone-app-flat.png"
						height={400}
						width={{ mobileXS: "90vw", mobileL: "70vw", tablet: 400 }}
						sx={{
							animation: "floatAnimation 2s infinite alternate ease-in-out",
							"@keyframes floatAnimation": {
								from: { transform: "translateY(0)" },
								to: { transform: "translateY(-10px)" },
							},
						}}
					/>
					<Stack sx={{ width: 280, gap: 2 }}>
						<Typography
							fontSize={{
								mobileXS: "1.3rem",
							}}
							sx={{ textAlign: "left", mt: "2rem" }}
							variant="title"
							component="p"
							fontWeight={500}
						>
							Balances and Spending Insights:
						</Typography>
						<Stack direction="row" alignItems="center" gap={2}>
							<LinkIcon sx={{ color: "primary.main" }} />
							<Typography variant="body2">
								Simplify debts for a clearer financial picture.
							</Typography>
						</Stack>
						<Stack direction="row" alignItems="center" gap={2}>
							<LinkIcon sx={{ color: "primary.main" }} />
							<Typography variant="body2">
								Calculate total balances with ease.
							</Typography>
						</Stack>
						<Stack direction="row" alignItems="center" gap={2}>
							<LinkIcon sx={{ color: "primary.main" }} />
							<Typography variant="body2">
								Gain insights with comprehensive spending totals.
							</Typography>
						</Stack>
					</Stack>
				</Stack>
			</Stack>

			<Stack
				sx={{
					px: { mobileXS: 2, tabletL: 16 },
					backgroundImage: `linear-gradient(rgba(0,0,0,0.7),rgba(0,0,0,0.7))`,
					backgroundRepeat: "no-repeat",
					backgroundSize: "cover",
					bgcolor: "background.dark",
					py: { mobileXS: 4, tabletL: 8 },
					// backgroundPositionX: "50%",
					// backgroundPositionY: "0%",
				}}
				direction={{ mobileXS: "column", tablet: "row" }}
			>
				<Stack sx={{ width: { mobileXS: "100%", tablet: "50%" } }}>
					<Typography
						fontSize={{
							mobileXS: "2rem",
							tabletS: "3rem",
						}}
						sx={{ textAlign: "left", opacity: 0.7 }}
						variant="title"
						component="p"
						fontWeight={700}
					>
						Unlock Premium Benefits with Dutchkar
					</Typography>
					<Typography
						sx={{
							textAlign: "left",
							position: "relative",
							opacity: 0.8,
							my: "1rem",
						}}
						variant="accent"
						component="p"
					>
						A seamless, ad-free journey with exclusive perks and personalized
						touch.
					</Typography>
					<Stack direction="row" alignItems="center" gap={2} sx={{ my: 1 }}>
						<IconButton
							sx={{
								color: "primary.main",
								background: "#212225",
								borderRadius: "50%",
								p: 1,
							}}
						>
							<DoneIcon sx={{ color: "primary.main" }} />
						</IconButton>
						<Typography
							variant="body2"
							fontSize={{ mobileXS: "1rem" }}
							fontWeight={{ mobileXS: "700" }}
						>
							Early Feature Access
						</Typography>
					</Stack>
					<Stack direction="row" alignItems="center" gap={2} sx={{ my: 1 }}>
						<IconButton
							sx={{
								color: "primary.main",
								background: "#212225",
								borderRadius: "50%",
								p: 1,
							}}
						>
							<DoneIcon sx={{ color: "primary.main" }} />
						</IconButton>
						<Typography
							variant="body2"
							fontSize={{ mobileXS: "1rem" }}
							fontWeight={{ mobileXS: "700" }}
						>
							Ad-free experience
						</Typography>
					</Stack>
					<Stack direction="row" alignItems="center" gap={2} sx={{ my: 1 }}>
						<IconButton
							sx={{
								color: "primary.main",
								background: "#212225",
								borderRadius: "50%",
								p: 1,
							}}
						>
							<DoneIcon sx={{ color: "primary.main" }} />
						</IconButton>
						<Typography
							variant="body2"
							fontSize={{ mobileXS: "1rem" }}
							fontWeight={{ mobileXS: "700" }}
						>
							Personalized Touch
						</Typography>
					</Stack>

					<Stack direction="row" alignItems="flex-start" gap={2} sx={{ my: 2 }}>
						<Link
							href="https://apps.apple.com/in/app/dutchkar/id6478379391"
							target="_blank"
							title="Dutchkar app on App Store"
							style={{ width: "50%" }}
						>
							<Box
								component="img"
								src="/app-store-badge.svg"
								sx={{ objectFit: "cover", cursor: "pointer" }}
								width={"100%"}
								height={100}
							/>
						</Link>
						<Link
							href="https://play.google.com/store/apps/details?id=com.breath_263.dutchkar&pcampaignid=web_share"
							target="_blank"
							title="Dutchkar app on Play Store"
							style={{ width: "50%" }}
						>
							<Box
								component="img"
								sx={{ objectFit: "cover", cursor: "pointer" }}
								src="/google-play-badge.svg"
								width={"100%"}
								height={100}
							/>
						</Link>
					</Stack>
				</Stack>
				<Stack sx={{ width: { mobileXS: "100%", tablet: "50%" } }}>
					<Box
						component="img"
						src="/pedestal.png"
						// height={400}
						width={"100%"}
						sx={
							{
								// animation: "floatAnimation 2s infinite alternate ease-in-out",
								// "@keyframes floatAnimation": {
								// 	from: { transform: "translateY(0)" },
								// 	to: { transform: "translateY(-10px)" },
								// },
							}
						}
					/>
				</Stack>
			</Stack>
			<Footer />
		</main>
	);
}
