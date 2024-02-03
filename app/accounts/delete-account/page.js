"use client";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
export default function page() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		username: "",
		password: "",
		showPassword: false,
	});

	const handleChange = (prop) => (event) => {
		setFormData({ ...formData, [prop]: event.target.value });
	};

	const [isLoading, setIsLoading] = useState(false);
	const router = useRouter();

	const handleSubmit = async () => {
		try {
			setIsLoading(true);
			const response = await axios.post("/user/delete-account-request", {
				email: formData.email,
			});
			console.log(response.data);

			setIsLoading(false);
			alert("Please check your registered email");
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
				Enter your email and we will send you a deletion link over the
				registered email
			</Typography>

			<Box
				sx={{
					mx: {
						mobileXS: "1rem",
					},
				}}
			>
				<TextField
					label="Email"
					variant="outlined"
					value={formData.email}
					onChange={handleChange("email")}
					margin="normal"
					fullWidth
					sx={{
						"* input": {
							color: "#fff",
						},
						"* fieldset": {
							borderColor: "background.grey",
						},
					}}
				/>
			</Box>

			<Button
				sx={{ borderRadius: 0, textTransform: "capitalize", my: 2 }}
				variant="contained"
				color="primary"
				onClick={handleSubmit}
				disabled={isLoading}
			>
				Submit
			</Button>
		</Stack>
	);
}
