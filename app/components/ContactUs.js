"use client";
import { Snackbar, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import FilledTextField from "./@mui/FilledTextField";
import FilledButton from "./@mui/FilledButton";

export default function ContactUs() {
	const [message, setMessage] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [details, setDetails] = useState({
		name: "",
		message: "",
		subject: "",
		email: "",
	});

	const handleSubmit = async () => {
		try {
			// if (
			// 	!details.name ||
			// 	!details.email ||
			// 	!details.subject ||
			// 	!details.message
			// ) {
			// 	return setMessage("Please fill in all the required fields.");
			// }

			// // Email validation
			// const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			// if (!emailRegex.test(details.email)) {
			// 	return setMessage("Please enter a valid email address.");
			// }
			// setIsLoading(true);
			// const response = await fetch("/api/contact-us", {
			// 	method: "POST",
			// 	body: JSON.stringify({ details }),
			// });
			// setIsLoading(false);
			// const responseJson = await response.json();
			// console.log(responseJson);
			setMessage("Query submitted");
		} catch (error) {
			console.log(error);
			setMessage("Something went wrong. Please try again later");
		}
	};

	return (
		<Stack sx={{ width: { mobileXS: "100%", tablet: "50%" }, mt: 4, gap: 2 }}>
			<Snackbar
				anchorOrigin={{ vertical: "top", horizontal: "center" }}
				open={!!message}
				onClose={() => setMessage("")}
				message={message}
			/>
			<Typography
				variant="title"
				fontWeight={700}
				fontSize={{ mobileXS: "1.5rem" }}
			>
				Haven't found the right help?
			</Typography>
			<FilledTextField
				placeholder="Name"
				label="Name"
				sx={{ ">div": { bgcolor: "transparent" } }}
				variant="outlined"
				value={details.name}
				onChange={(e) => {
					setDetails({
						...details,
						name: e.target.value,
					});
				}}
			/>
			<FilledTextField
				placeholder="Email"
				label="Email"
				sx={{ ">div": { bgcolor: "transparent" } }}
				variant="outlined"
				value={details.email}
				onChange={(e) => {
					setDetails({
						...details,
						email: e.target.value,
					});
				}}
			/>
			<FilledTextField
				placeholder="Subject"
				label="Subject"
				sx={{ ">div": { bgcolor: "transparent" } }}
				variant="outlined"
				value={details.subject}
				onChange={(e) => {
					setDetails({
						...details,
						subject: e.target.value,
					});
				}}
			/>
			<FilledTextField
				placeholder="Message"
				label="Message"
				sx={{ ">div": { bgcolor: "transparent" } }}
				variant="outlined"
				multiline
				value={details.message}
				onChange={(e) => {
					setDetails({
						...details,
						message: e.target.value,
					});
				}}
				rows={3}
			/>
			<FilledButton
				onClick={handleSubmit}
				disabled={isLoading}
				sx={{ bgcolor: "#000", color: "#fff", width: "10rem" }}
			>
				Submit Now
			</FilledButton>
		</Stack>
	);
}
