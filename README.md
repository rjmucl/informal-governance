# The Money Behind Digital Authoritarianism

A research website on who pays for propaganda and surveillance in Eastern Europe and the Caucasus, and how that control protects the money. It is a group project for SESS0002 Governance and Corruption at the UCL School of Slavonic and East European Studies.

Live site: https://rrm-07.github.io/informal-governance/

## The argument

The site asks whether corruption is a by-product of digital authoritarianism or the informal infrastructure that keeps it running. Its answer is that the two form a self-reinforcing loop: informal money pays for propaganda and surveillance, and that control protects the money.

Hungary is the primary case throughout, from the Fidesz two-thirds majority of 2010 to the frozen EU funds and protests of 2024-25. Each page pairs it with the country that tests the same link in the loop most sharply. The analysis uses the three modalities of informal governance set out by Baez-Camargo and Ledeneva (2017): co-optation, control and camouflage. Every case has to show an informal practice (a hidden payment, a favour or selective law enforcement) or it is dropped.

## The five pages

| | Question | Focus | Cases | Author |
|---|---|---|---|---|
| 01 | Who buys the tools | How surveillance tools were bought, who sold them and who profited | Hungary, Poland | Kira Li |
| 02 | Who gets watched | Journalists, opposition figures and civil society under surveillance | Hungary, Serbia | Denise Abdymomunova |
| 03 | Who gets jailed | The law as a weapon: prosecutors, courts and the Sovereignty Protection Office | Hungary, Azerbaijan | Robert Marin |
| 04 | Who resists | Protest, investigative journalism and civic organisation | Hungary, Serbia | Ruby Leng |
| 05 | Who gets bought abroad | Strategic corruption: Budapest's relationships with Brussels, Moscow and Baku | Hungary, EU | Eva Vidyaeva |

Pages 01, 03 and 05 are written; 02 and 04 are still drafts (December 2026).

## On the home page

- A scroll story that follows the money round the loop in six steps.
- An interactive diagram of the loop that links each page to its evidence and can be filtered by country, with a table of the links between Hungary and the other cases.
- A table of cases, a seven-question quiz and a further reading list.
- "Ask the site", a question box that answers by quoting the closest passage from the finished pages. Nothing is generated and nothing typed leaves the browser.

## Running it

A static site with no build step: open `index.html` or serve the folder. The page list, loop evidence and quiz live in `assets/site.js`, the essays in `pages/`, and the project description, contributors and image credits in `about.html`.
