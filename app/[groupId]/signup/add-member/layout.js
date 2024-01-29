import React from "react";

export const metadata = {
	title: "Dutchkar | Add Members to Your Expense Group",
	description:
		"Easily add members to your Dutchkar expense group and streamline expense sharing. Collaborate with friends and manage shared bills effortlessly.",
	applicationName: "Dutchkar",
	keywords: [
		"add member",
		"group management",
		"expense sharing",
		"friend collaboration",
		"financial transactions",
		"budgeting",
	],
	authors: [{ name: "Aspirebels Private Limited" }], // Replace with the relevant author information
	openGraph: {
		title: "Dutchkar - Add Members to Your Expense Group",
		description:
			"Easily add members to your Dutchkar expense group and streamline expense sharing. Collaborate with friends and manage shared bills effortlessly.",
		url: "https://www.dutchkar.com/[groupId]/signup/add-member", // Replace with the actual URL of your Add Member page
		siteName: "Dutchkar",
		images: [
			{
				url: "https://www.dutchkar.com/assets/logo.png", // Replace with an actual image URL related to adding members
				width: 1200,
				height: 630,
				alt: "Add Member to Dutchkar Expense Group",
			},
		],
		type: "website",
	},
	metadataBase: new URL("https://www.dutchkar.com"), // Replace with your actual website URL
};

export default function layout({ children }) {
	return <div>{children}</div>;
}
