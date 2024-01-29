import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Box,
	Stack,
	Typography,
} from "@mui/material";
import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ContactUs from "../components/ContactUs";

const faqs = [
	{
		question: "How do I create a group?",
		answer:
			"Tap on the Groups tab. Find and click on 'Start a new group' at the bottom of your list. Add a name, choose the type, and click 'done'.",
	},
	{
		question: "How do I join a group that already exists? ",
		answer:
			"You can't do it alone, but someone already in the group can invite you with a link.Here's what they do:Open the group and click on a white icon at the top right corner..Choose the option to invite via a link and share that link with you.Click on the link, sign in online, and now you're in the group! You can handle expenses right from the app.",
	},
	{
		question: "How to use Dutchkar? ",
		answer:
			"Dutchkar is an app that helps you split expenses with your friends. It allows you to add bills, keep track of who owes what, and easily settle up. Here's a simple guide on how to use it:Sign Up:First things first, create an account!Create a Group:Make a group for specific people, like your flatmates or travel buddies.Share an invite link with group members so they can join and add expenses.Add Expenses:In your group, tap on Add expense.Fill in details like the total cost, who paid, and how much each person owes.Once you hit tick, Dutchkar updates everyone's balances.Settle Up:After adding several expenses, it's time to settle up.Hit the Settle up button to repay your friends.You can record cash payments too, just in case you handed money to a friend outside the app.Dutchkar makes splitting expenses hassle-free making it the only split you will ever want!",
	},
	{
		question: "I'm having trouble logging into my account",
		answer:
			"Make sure you're using the right email address – Occasionally, individuals register for Dutchkar with one email address and then attempt to log in later using a different one. If Dutchkar indicates it can't locate an account for your email address, it might be because you initially signed up with a different email or possibly spelled your address slightly differently.",
	},
];

export default function page() {
	return (
		<Box sx={{ bgcolor: "common.main" }}>
			<Stack
				sx={{
					width: "100vw",
					height: {
						mobileXS: "20rem",
						tablet: "20rem",
						tabletL: "30rem",
					},
					px: "10%",
					py: "10%",
					justifyContent: "flex-end",
					background:
						"linear-gradient(rgba(22, 28, 36, 0.8), rgba(22, 28, 36, 0.8)) center center / cover no-repeat, url(/faqs.jpg)",
				}}
			>
				<Typography
					variant="title"
					fontWeight={800}
					color="primary.main"
					fontSize={{ mobileXS: "2rem", tabletL: "4rem" }}
					sx={{ zIndex: 100 }}
				>
					How <br />
					<Typography
						variant="title"
						component="span"
						fontSize="inherit"
						color="#fff"
					>
						can we help you?
					</Typography>
				</Typography>
			</Stack>
			<Stack
				sx={{
					mx: "auto",
					width: {
						mobileXS: "95%",
						mobileL: "90%",
						tablet: "80%",
					},
					py: 8,
				}}
			>
				<Typography
					variant="title"
					component="p"
					fontSize={{ mobileXS: "1.5rem", tablet: "2rem" }}
					fontWeight={700}
				>
					Frequently asked questions
				</Typography>
				<Stack
					direction={{ mobileXS: "column", tablet: "row" }}
					gap={{ tablet: 4 }}
				>
					<Stack sx={{ width: { mobileXS: "100%", tablet: "50%" }, mt: 4 }}>
						{faqs.map(({ question, answer }, index) => {
							return (
								<Accordion
									key={index}
									sx={{
										background: "transparent",
										p: {
											mobileXS: 1,
										},
										boxShadow: "none",
									}}
								>
									<AccordionSummary
										expandIcon={<ExpandMoreIcon />}
										aria-controls="panel1a-content"
										id="panel1a-header"
									>
										<Typography>{question}</Typography>
									</AccordionSummary>
									<AccordionDetails>
										<Typography>{answer}</Typography>
									</AccordionDetails>
								</Accordion>
							);
						})}
					</Stack>
					<ContactUs />
				</Stack>
			</Stack>
		</Box>
	);
}
