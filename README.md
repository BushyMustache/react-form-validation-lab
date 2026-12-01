# Riverside Vets

The starter project for the SDEV 355 lab on validating and submitting a form
with React Hook Form.

A vet clinic's appointment request page. The form on the left asks for a pet's
details, and the panel on the right shows the request once the clinic's API has
accepted it. At the start the form uses `useForm` and `register`, but it checks
only Day, Your phone and Reason for the visit, and it sends nothing.

## Running it

The project has two parts, and they run in two terminals.

```bash
npm install
npm run api     # the clinic's API, on http://localhost:4100
```

In a second terminal:

```bash
npm run dev     # the app, usually on http://localhost:5173
```

## The clinic's rules

| field | rule |
|---|---|
| Pet's name | required, and not only spaces |
| Animal | dog, cat, rabbit or other; for other, which animal |
| Weight (kg) | a number from 0.1 to 100 |
| Day | a day the clinic still has free; this API treats today and tomorrow as fully booked |
| Your phone | written as 206-555-0142 |
| Reason for the visit | required, and at most 200 characters |

The API checks every rule. It answers `201` with the accepted request, or `400`
with `{ "field": ..., "error": ... }` naming the field it refused. It keeps
nothing between runs, and answers each request after about a second.

## What is where

| file | what it does |
|---|---|
| `src/components/RequestForm.jsx` | the appointment form, the file you change in the lab |
| `src/components/Confirmation.jsx` | the panel that shows the accepted request |
| `src/App.jsx` | holds the accepted request and lays out the page |
| `src/api.js` | the address of the clinic's API |
| `src/data/species.js` | the kinds of animal the form offers |
| `api/server.js` | the clinic's API |

## The finished version

The `solution` branch holds the app as it is at the end of the lab:

```bash
git checkout solution
```
