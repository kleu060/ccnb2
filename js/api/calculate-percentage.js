import DataTable from "datatables.net-bs5";


export function calcuatePercentInputListener(tableElementSelector, inputClassName, inputColumn, percentColumn) {
    const tableEl = document.querySelector(tableElementSelector);
    if (!tableEl || tableEl.dataset.listenerAttached === "true") return;

    tableEl.addEventListener('input', function (e) {
        if (e.target && e.target.classList.contains(inputClassName)) {
            let input = e.target;
            let tr = input.closest('tr');
            let activeTable = new DataTable.Api(tableEl);
            let row = activeTable.row(tr);
            let rowData = row.data();

            if (rowData) {
                rowData.weight = input.value || "0";
            }

            recalculateEstimateCounts(inputColumn, percentColumn, activeTable, inputClassName);
        }
    });

    tableEl.dataset.listenerAttached = "true";
}

export function recalculateEstimateCounts(inputColumn, percentColumn, api, inputClassName = 'input-weight') {
    let totalWeight = 0;

    // Step 1: Read live values directly from the DOM <input> elements across all rows
    api.rows().every(function () {
        let rowNode = this.node();
        let inputEl = rowNode ? rowNode.querySelector(`.${inputClassName}`) : null;
        let val = inputEl ? parseFloat(inputEl.value) : 0;
        totalWeight += isNaN(val) ? 0 : val;
    });

    // Step 2: Calculate percentages and update the DOM and DataTables cache
    api.rows().every(function (rowIndex) {
        let rowNode = this.node();
        let inputEl = rowNode ? rowNode.querySelector(`.${inputClassName}`) : null;
        let weight = inputEl ? parseFloat(inputEl.value) : 0;
        weight = isNaN(weight) ? 0 : weight;

        let percentage = totalWeight > 0 ? ((weight / totalWeight) * 100).toFixed(0) + '%' : '0%';

        // Update internal cache
        let rowData = this.data();
        if (rowData) {
            rowData.estimate_count = percentage;
        }

        // Update visible cell directly without redrawing the table (preserves input focus)
        let percentCellNode = api.cell(rowIndex, percentColumn).node();
        if (percentCellNode) {
            percentCellNode.textContent = percentage;
        }
    });

    // Step 3: Update the footer cell directly
    let footerCell = api.column(inputColumn).footer();
    if (footerCell) {
        footerCell.textContent = totalWeight;
    }
}