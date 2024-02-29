import { Box, Stack, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";

export default function Footer() {
	return (
		<Stack
			direction={{ mobileXS: "column", tablet: "row" }}
			sx={{
				px: { mobileXS: 2, tabletL: 16 },
				justifyContent: "space-between",
				py: { mobileXS: 2, tablet: 6, tabletL: 12 },
				backgroundImage: `linear-gradient(rgba(0,0,0,0.7),rgba(0,0,0,0.7)),url(/overlay_7.png)`,
				backgroundRepeat: "no-repeat",
				backgroundSize: "cover",
				bgcolor: "background.dark",
				backgroundPositionX: "50%",
				backgroundPositionY: "0%",
				gap: { mobileXS: 4, tablet: 0 },
			}}
		>
			<Stack
				sx={{
					width: { mobileXS: "100%", tablet: "40%" },
					alignItems: "center",
				}}
			>
				<Box
					sx={{
						width: {
							mobileXS: 120,
						},
						height: {
							mobileXS: 120,
						},
						position: "relative",
					}}
				>
					<Image
						src={"/transparent.png"}
						sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
						alt="Dockete Logo"
						fill
					/>
				</Box>
				<Typography variant="body2" sx={{ opacity: 0.8 }}>
					Easily manage and split expenses with Dutchkar. Keep track of shared
					bills, and simplify your financial transactions with friends. Easily
					manage and split expenses with Dutchkar. Keep track of shared bills,
					and simplify your financial transactions with friends.
				</Typography>
			</Stack>

			<Stack
				sx={{
					width: { mobileXS: "100%", tablet: "50%" },
					justifyContent: "space-between",
					gap: { mobileXS: 2, tablet: 4 },
				}}
			>
				<Stack
					direction={{ mobileXS: "column", tablet: "row" }}
					sx={{ justifyContent: "space-between" }}
				>
					<Stack sx={{ width: { mobileXS: "100%", tablet: "40%" }, rowGap: 1 }}>
						<Typography
							variant="title"
							fontWeight={600}
							sx={{ mb: { mobileXS: 0, mobileL: 2 } }}
						>
							Location
						</Typography>
						<Typography variant="accent" sx={{ opacity: 0.8 }}>
							B-11, Talwandi, Kota, Rajasthan
						</Typography>
					</Stack>
					<Stack sx={{ width: { mobileXS: "100%", tablet: "40%" }, rowGap: 1 }}>
						<Typography
							variant="title"
							fontWeight={600}
							sx={{ mb: { mobileXS: 0, mobileL: 2 } }}
						>
							Contact
						</Typography>
						<Typography variant="body2" sx={{ opacity: 0.8 }}>
							✉️ dutchkar@gmail.com
						</Typography>
						<Typography variant="accent" sx={{ opacity: 0.8 }}>
							📞 +91 9987810440
						</Typography>
					</Stack>
				</Stack>
				<Stack
					direction={{ mobileXS: "column", tablet: "row" }}
					sx={{ justifyContent: "space-between" }}
				>
					<Stack sx={{ width: { mobileXS: "100%", tablet: "40%" }, rowGap: 1 }}>
						<Typography
							variant="title"
							fontWeight={600}
							sx={{ mb: { mobileXS: 0, mobileL: 2 } }}
						>
							Explore
						</Typography>
						<Typography
							variant="body2"
							component="a"
							href="/terms"
							sx={{ opacity: 0.8 }}
						>
							Terms and Conditions
						</Typography>
						<Typography
							variant="body2"
							component="a"
							href="/privacy-policy"
							sx={{ opacity: 0.8 }}
						>
							Privacy Policy
						</Typography>
						<Typography
							variant="body2"
							component="a"
							href="/accounts/delete-account"
							sx={{ opacity: 0.8 }}
						>
							Delete account
						</Typography>
					</Stack>
					<Stack sx={{ width: { mobileXS: "100%", tablet: "40%" }, rowGap: 1 }}>
						<Typography
							variant="title"
							fontWeight={600}
							sx={{ mb: { mobileXS: 0, mobileL: 2 } }}
						>
							Talk Us
						</Typography>
						<Typography
							variant="body2"
							component="a"
							href="https://www.facebook.com/profile.php?id=61556538015551"
							target="_blank"
							sx={{ opacity: 0.8 }}
						>
							Facebook
						</Typography>
						<Typography
							variant="body2"
							component="a"
							href="https://www.instagram.com/dutchkar_app/"
							target="_blank"
							sx={{ opacity: 0.8 }}
						>
							Instagram
						</Typography>
					</Stack>
				</Stack>
			</Stack>
		</Stack>
	);
}
