import { Octokit } from "octokit"
import * as cheerio from 'cheerio';
const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

export default async function handler(req, res) {
  const input = req.query.query
  const response = await octokit.request('GET /search/code', {
    q: `${input} repo:silentforest134531/wwweb language:html`,
    headers: {
      'X-GitHub-Api-Version': '2026-03-10'
    }
  })
  const data = response.data
  const paths = data.items.map(item => item.path).filter(item => item !== "index.html").filter(item => item !== "search.html").map(paths => 'https://wwweb-alpha.vercel.app/' + paths + " ")
  return res.status(200).json(paths)
}
