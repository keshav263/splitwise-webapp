"use client";
import {
	Box,
	Button,
	IconButton,
	InputAdornment,
	Stack,
	TextField,
	Typography,
} from "@mui/material";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

export default function page({ params }) {
	const [isLoading, setIsLoading] = useState(false);
	const [groupDetails, setGroupDetails] = useState({ name: "" });
	const { groupId } = params;
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		username: "",
		password: "",
		showPassword: false,
	});
	const getGroupDetails = async () => {
		try {
			setIsLoading(true);
			const response = await axios.get(`/group/get-group-details/${groupId}`);
			if (response.data.success) {
				setGroupDetails(response.data.group);
			}
			setIsLoading(false);
		} catch (error) {
			setIsLoading(false);
			alert("Something went wrong");
		}
	};

	const handleChange = (prop) => (event) => {
		setFormData({ ...formData, [prop]: event.target.value });
	};

	const handleTogglePasswordVisibility = () => {
		setFormData({ ...formData, showPassword: !formData.showPassword });
	};
	const handleSubmit = async () => {
		try {
			setIsLoading(true);
			const response = await axios.post("/auth/signup", {
				email: formData.email,
				password: formData.password,
				name: formData.name,
				username: formData.username,
			});
			console.log(response.data);

			const newResponse = await axios.post("/group/add-member", {
				groupId,
				userId: response.data.user._id,
			});

			console.log(newResponse.data);

			setIsLoading(false);
		} catch (error) {
			setIsLoading(false);
			alert("Something went wrong");
			console.log(error);
		}
	};

	useEffect(() => {
		getGroupDetails();
	}, []);

	if (isLoading) {
		return <div>Loading...</div>;
	}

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
					},
					objectFit: "cover",
				}}
			/>
			<Typography variant="h5">Welcome to Dutchkar!</Typography>
			<Typography variant="h6" fontSize={{ mobileXS: "0.9rem" }}>
				Join {groupDetails.name}
			</Typography>

			<Box
				sx={{
					mx: {
						mobileXS: "1rem",
					},
				}}
			>
				<TextField
					label="Full Name"
					variant="outlined"
					value={formData.name}
					onChange={handleChange("name")}
					margin="normal"
					fullWidth
					sx={{
						"* input": {
							color: "#fff",
						},
						"* fieldset": {
							borderColor: "accent.main",
						},
					}}
				/>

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
							borderColor: "accent.main",
						},
					}}
				/>

				<TextField
					label="Username"
					variant="outlined"
					value={formData.username}
					onChange={handleChange("username")}
					margin="normal"
					fullWidth
					sx={{
						"* input": {
							color: "#fff",
						},
						"* fieldset": {
							borderColor: "accent.main",
						},
					}}
				/>

				<TextField
					label="Password"
					variant="outlined"
					type={formData.showPassword ? "text" : "password"}
					value={formData.password}
					onChange={handleChange("password")}
					margin="normal"
					fullWidth
					InputProps={{
						endAdornment: (
							<InputAdornment position="end">
								<IconButton onClick={handleTogglePasswordVisibility}>
									{formData.showPassword ? (
										<VisibilityOffIcon />
									) : (
										<VisibilityIcon />
									)}
								</IconButton>
							</InputAdornment>
						),
					}}
					sx={{
						"* input": {
							color: "#fff",
						},
						"* fieldset": {
							borderColor: "accent.main",
						},
					}}
				/>
				<Typography variant="body2">
					Already have a Splitiwise account?{" "}
					<Typography
						variant="body2"
						component="a"
						color="primary.main"
						href={`/${groupId}/login/add-member`}
					>
						Click here
					</Typography>
				</Typography>
			</Box>

			<Button
				sx={{ borderRadius: 0, textTransform: "capitalize", my: 2 }}
				variant="contained"
				color="primary"
				onClick={handleSubmit}
			>
				Submit
			</Button>
		</Stack>
	);
}
