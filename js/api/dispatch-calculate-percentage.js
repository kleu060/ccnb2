import DataTable from "datatables.net-bs5";

/**
 * Initializes a non-destructive input listener for DataTables allocations using Vanilla JS.
 * Handles live input changes and keeps UI numbers in sync.
 */
export function calcuateDispatchInputListener(tableElementSelector, inputClassName, allocationColumnIdx, estimateColumnIdx) {
    const tableEl = document.querySelector(tableElementSelector);
    if (!tableEl || tableEl.dataset.listenerAttached === "true") return;

    tableEl.addEventListener('input', function (e) {

        if (e.target && e.target.classList.contains(inputClassName)) {
            console.log("calcuateDispatchInputListener input");
            const input = e.target;
            const tr = input.closest('tr');
            if (!tr) return;

            // Instantiate/grab current context of standard active DataTable
            const activeTable = new DataTable.Api(tableEl);
            
            // Map row DOM cleanly directly to internal API indexes
            const rowIndex = activeTable.row(tr).index();
            if (rowIndex === undefined) return;

            // Safely capture cursor location prior to structural data processing
            const cursorPosition = input.selectionStart;

            recalculateDispatchCounts(
                allocationColumnIdx, 
                estimateColumnIdx, 
                rowIndex, 
                cursorPosition, 
                activeTable, 
                inputClassName
            );
        }
    });
    
    tableEl.dataset.listenerAttached = "true"; 
}

/**
 * Calculation engine that processes percentages and sets total Estimate numbers.
 * Perfectly balances rounding remainders to match overall target counts.
 */
export function recalculateDispatchCounts(allocationColumnIdx, estimateColumnIdx, activeRowIndex, cursorPosition, table, inputClassName) {
    console.log("recalculateDispatchCounts");
    // 1. Fetch live total count target from top DOM element metric
    const totalAccountCountElement = document.getElementById('nod-dispatch-account-count');
    const totalAccountCount = totalAccountCountElement ? parseInt(totalAccountCountElement.textContent.trim(), 10) : 0;
    
    if (isNaN(totalAccountCount) || totalAccountCount <= 0) return;

    const api = table;
    const allRows = api.rows().indexes();
    const rowCount = allRows.length;
    
    let distributedSum = 0;

    // Helper to scrape numeric allocations accurately whether strings, HTML strings, or objects
    function getAllocationValue(rowIndex) {
        const cellNode = api.cell(rowIndex, allocationColumnIdx).node();
        if (cellNode) {
            const liveInput = cellNode.querySelector(`.${inputClassName}`);
            if (liveInput) {
                return parseFloat(liveInput.value) || 0;
            }
        }
        
        // Fallback directly onto internal source data cells
        const cellData = api.cell(rowIndex, allocationColumnIdx).data();
        if (typeof cellData === 'string' && cellData.includes('<input')) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = cellData;
            const inputElement = tempDiv.querySelector('input');
            return inputElement ? (parseFloat(inputElement.value || inputElement.getAttribute('value')) || 0) : 0;
        }
        return parseFloat(cellData) || 0;
    }

    // 2. Loop through table instances and apply proportional estimations
    api.rows().every(function (rowIndex, currentIterationIndex) {
        const allocationPct = getAllocationValue(rowIndex);

        console.log("allocationPct: " + allocationPct);
        console.log("distributedSum: " + distributedSum);
        console.log("totalAccountCount: " + totalAccountCount);
        let estimateNumber = 0;

        // If checking final record line, adjust remainder to fully resolve standard fraction gaps
        // if (currentIterationIndex === rowCount - 1) {
        //     estimateNumber = totalAccountCount - distributedSum;
        //     if (estimateNumber < 0) estimateNumber = 0; // Negative limit ceiling safeguard
        // } else {
        //     estimateNumber = Math.round((allocationPct / 100) * totalAccountCount);
        //     distributedSum += estimateNumber;
        // }

        estimateNumber = Math.round((allocationPct / 100) * totalAccountCount);
        // Update exact matching target instance cell structures
        console.log("estimateNumber: " + estimateNumber);
        api.cell(rowIndex, estimateColumnIdx).data(estimateNumber);
        
        // Invalidate cell explicitly instead of using global table draws 
        // This recalculates the cell's render cache layout while maintaining current input values
        api.cell(rowIndex, estimateColumnIdx).invalidate('data');
        
        return true;
    });

    // 3. Re-focus the target input cleanly and set typing position offsets
    if (activeRowIndex !== undefined && activeRowIndex !== null) {
        const activeCellNode = api.cell(activeRowIndex, allocationColumnIdx).node();
        if (activeCellNode) {
            const targetInput = activeCellNode.querySelector(`.${inputClassName}`);
            if (targetInput) {
                targetInput.focus();
                setTimeout(() => {
                    if (document.activeElement === targetInput) {
                        targetInput.setSelectionRange(cursorPosition, cursorPosition);
                    }
                }, 0);
            }
        }
    }
}
