#  Human Genes

datavisyn Coding Challenge



## Features

- Extract gene data from a CSV file.
- Display fetched data in the Table with Pagination.
- Display gene detail on a pop-up modal by clicking on each row.
- Display gene data in 2 modes (short description & full description).
- Display a dropdown to toggle between different types of charts.
- Display Recharts/Echarts/VegaLite Charts for each single gene.
- Display Plotly Chart for each single gene expression.
- The app is completely component-based.
- Use axios to fetch the details information for each gene using the GTEx api.

## Installation

Install the genes project with npm:

```bash
  git clone https://github.com/safariehsan/genes
  cd genes
  npm install
```

Run the genes project with npm:

```bash
  npm run dev
```
## Acknowledgements

 Library used in this project:
 - React.js 19 using Vite.
 - TailwindCSS as the UI Library.
 - Axios library for the api data-fetching
 - Vega/VegsLite/VegaTooltip to display Vegalite chart.
 - Recharts/Echarts to display the corresponding charts.
 - Papaparse to parse & extract data from the CSV file to the React app.
 - React-Plotly to display the chart for gene-expression.



## Authors

- [@safariehsan](https://www.github.com/safariehsan)


## Documentation

I tried to follow the best practices of React.js app development.
I used Git commands from the first step of my development.
For each feature/component, I created a new branch, committed my changes, and pushed to the remote repo on my GitHub account.

There are 3 main folders, services/components/hooks: 

In the services folder, the api file is located, which is responsible for calling the search-gene api GET method, to get the data for single gene details information (using Ensembl field).

In the components folder, obviously, there are the main components, like Modal, Table, Charts, ...

In the interfaces folder, I defined & exported all interfaces used in the projects.

In the hooks folder, there are 2 custom hooks, useInfo/useFetch. useFetch is responsible for fetching the data from the CSV file, using Papaparse lib. In the component, we only need to call this custom hook and pass 2 arguments: pageSize/URL. As the output, we will get data, loading/error state, ...
And by using the useFetch custom hook, we can only send the geneId (Ensembl), and get all detailed information about this single gene on the GTEx api.
