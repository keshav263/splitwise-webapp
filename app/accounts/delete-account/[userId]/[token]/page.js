"use client";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
export default function page({ params }) {
	const { userId, token } = params;
	const [isLoading, setIsLoading] = useState(false);
	const router = useRouter();
	const handleSubmit = async () => {
		try {
			setIsLoading(true);
			const response = await axios.post(
				"/user/delete-account",
				{
					token,
					userId,
				},
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				}
			);
			console.log(response.data);

			setIsLoading(false);
			alert("Your account has been deleted");
			router.replace("/");
		} catch (error) {
			setIsLoading(false);
			alert(error.response.data.message || "Something went wrong");
			console.log(error);
		}
	};

	return (
		<Stack
			sx={{
				alignItems: "center",
				justifyContent: "center",
				height: "100vh",
				bgcolor: "background.dark",
			}}
		>
			<Box
				component="img"
				src="/logo.png"
				sx={{
					height: {
						mobileXS: "5rem",
					},
					width: {
						mobileXS: "100%",
						mobileL: "70%",
						tabletS: "70%",
						tablet: "12rem",
					},
					objectFit: "cover",
				}}
			/>
			<Typography variant="h5">Delete Dutchkar account?</Typography>
			<Typography variant="h6" fontSize={{ mobileXS: "0.9rem" }}>
				Are you sure you want to delete the account?
			</Typography>

			<Button
				sx={{ borderRadius: 0, textTransform: "capitalize", my: 2 }}
				variant="contained"
				color="primary"
				onClick={handleSubmit}
			>
				Delete account
			</Button>
		</Stack>
	);
}
