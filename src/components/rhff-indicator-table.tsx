import { useMemo } from "react";
import {
  createPaginatedRowModel,
  createSortedRowModel,
  flexRender,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowDownUp,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";

import { getIndicatorRoleLabel, type RhffIndicator } from "@/lib/rhff-measurement";

const indicatorTableFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
});

interface RhffIndicatorTableProps {
  indicators: RhffIndicator[];
  selectedIndicatorIds: string[];
  onToggleIndicator: (indicatorId: string) => void;
  onSelectForObservation: (indicatorId: string) => void;
}

export function RhffIndicatorTable({
  indicators,
  selectedIndicatorIds,
  onToggleIndicator,
  onSelectForObservation,
}: RhffIndicatorTableProps) {
  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "Indicator ID",
        sortDescFirst: false,
        cell: ({ row }: { row: { original: RhffIndicator } }) => (
          <span className="rhff-table__id">{row.original.id}</span>
        ),
        sortFn: (rowA, rowB, columnId) => {
          const left = String(rowA.getValue(columnId) ?? "");
          const right = String(rowB.getValue(columnId) ?? "");
          return left.localeCompare(right);
        },
      },
      {
        accessorKey: "name",
        header: "Indicator",
        sortDescFirst: false,
        sortFn: (rowA, rowB, columnId) => {
          const left = String(rowA.getValue(columnId) ?? "");
          const right = String(rowB.getValue(columnId) ?? "");
          return left.localeCompare(right);
        },
        cell: ({ row }: { row: { original: RhffIndicator } }) => {
          const indicator = row.original;
          return (
            <div className="rhff-table__indicator">
              <strong>{indicator.name}</strong>
              <p>{indicator.definition}</p>
              <details>
                <summary>Measurement notes</summary>
                <dl>
                  <div>
                    <dt>Construct</dt>
                    <dd>{indicator.construct}</dd>
                  </div>
                  <div>
                    <dt>Unit of analysis</dt>
                    <dd>{indicator.primaryUnit}</dd>
                  </div>
                  <div>
                    <dt>Unit of measure</dt>
                    <dd>{indicator.unit}</dd>
                  </div>
                  <div>
                    <dt>Reference period</dt>
                    <dd>{indicator.referencePeriod}</dd>
                  </div>
                  <div>
                    <dt>Suggested method</dt>
                    <dd>{indicator.method}</dd>
                  </div>
                  <div>
                    <dt>Privacy risk</dt>
                    <dd>{indicator.privacyRisk}</dd>
                  </div>
                  <div>
                    <dt>Disaggregation</dt>
                    <dd>{indicator.disaggregationPriority}</dd>
                  </div>
                  <div>
                    <dt>Aggregation status</dt>
                    <dd>{indicator.aggregationStatus.replaceAll("_", " ")}</dd>
                  </div>
                  <div>
                    <dt>Interpretation</dt>
                    <dd>{indicator.interpretationNotes}</dd>
                  </div>
                </dl>
              </details>
            </div>
          );
        },
      },
      {
        accessorKey: "measurementDomainId",
        sortFn: (rowA, rowB, columnId) =>
          String(rowA.getValue(columnId) ?? "").localeCompare(
            String(rowB.getValue(columnId) ?? ""),
          ),
        header: "Measurement group",
        cell: ({ row }: { row: { original: RhffIndicator } }) => (
          <span className="rhff-table__tag">
            {row.original.measurementDomainId} · {row.original.measurementDomainName}
          </span>
        ),
      },
      {
        accessorKey: "researchDomainId",
        sortFn: (rowA, rowB, columnId) =>
          String(rowA.getValue(columnId) ?? "").localeCompare(
            String(rowB.getValue(columnId) ?? ""),
          ),
        header: "Research link",
        cell: ({ row }: { row: { original: RhffIndicator } }) => (
          <span className="rhff-table__tag">{row.original.researchDomainId}</span>
        ),
      },
      {
        accessorKey: "role",
        sortFn: (rowA, rowB, columnId) =>
          String(rowA.getValue(columnId) ?? "").localeCompare(
            String(rowB.getValue(columnId) ?? ""),
          ),
        header: "Indicator role",
        cell: ({ row }: { row: { original: RhffIndicator } }) => (
          <span className="rhff-table__tag">{getIndicatorRoleLabel(row.original.role)}</span>
        ),
      },
      {
        accessorKey: "validationStatus",
        sortFn: (rowA, rowB, columnId) =>
          String(rowA.getValue(columnId) ?? "").localeCompare(
            String(rowB.getValue(columnId) ?? ""),
          ),
        header: "Validation",
        cell: ({ row }: { row: { original: RhffIndicator } }) => (
          <span className="rhff-table__status">
            {row.original.validationStatus.replaceAll("_", " ")}
          </span>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        cell: ({ row }: { row: { original: RhffIndicator } }) => {
          const indicator = row.original;
          const selected = selectedIndicatorIds.includes(indicator.id);
          return (
            <div className="rhff-table__actions">
              <button
                type="button"
                className="rhff-button rhff-button--quiet"
                onClick={() => onSelectForObservation(indicator.id)}
              >
                Record evidence
              </button>
              <button
                type="button"
                className={selected ? "rhff-icon-button is-selected" : "rhff-icon-button"}
                onClick={() => onToggleIndicator(indicator.id)}
                aria-label={
                  selected
                    ? `Remove ${indicator.name} from module`
                    : `Add ${indicator.name} to module`
                }
              >
                {selected ? <Check size={16} /> : <Plus size={16} />}
              </button>
            </div>
          );
        },
      },
    ],
    [onSelectForObservation, onToggleIndicator, selectedIndicatorIds],
  );

  const table = useTable(
    {
      features: indicatorTableFeatures,
      columns,
      data: indicators,
      getRowId: (indicator) => indicator.id,
      initialState: {
        pagination: {
          pageIndex: 0,
          pageSize: 10,
        },
      },
    },
    (state) => ({ pagination: state.pagination, sorting: state.sorting }),
  );

  const pageCount = table.getPageCount();
  const currentPage = table.state.pagination.pageIndex + 1;

  return (
    <div className="rhff-table">
      <div
        className="rhff-table__scroll"
        role="region"
        aria-label="RHFF indicator catalogue"
        tabIndex={0}
      >
        <table>
          <caption className="rhff-visually-hidden">
            RHFF candidate indicator catalogue. Sort a column using its heading.
          </caption>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      aria-sort={
                        sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none"
                      }
                    >
                      {header.isPlaceholder ? null : (
                        <button
                          type="button"
                          className="rhff-table__sort"
                          onClick={
                            header.column.getCanSort()
                              ? header.column.getToggleSortingHandler()
                              : undefined
                          }
                          disabled={!header.column.getCanSort()}
                          aria-label={
                            header.column.getCanSort()
                              ? `Sort by ${String(header.column.columnDef.header)}`
                              : undefined
                          }
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getCanSort() &&
                            (sorted === "asc" ? (
                              <ArrowUp size={13} />
                            ) : sorted === "desc" ? (
                              <ArrowDown size={13} />
                            ) : (
                              <ArrowDownUp size={13} />
                            ))}
                        </button>
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getPaginatedRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="rhff-table__empty">
                  No indicators match those filters. Try another term or domain.
                </td>
              </tr>
            ) : (
              table.getPaginatedRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getAllCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="rhff-table__pagination">
        <span>
          Showing {table.getRowModel().rows.length} of {indicators.length} filtered indicators
        </span>
        <div className="rhff-table__page-controls">
          <label>
            <span className="rhff-visually-hidden">Rows per page</span>
            <select
              value={table.state.pagination.pageSize}
              onChange={(event) => table.setPageSize(Number(event.target.value))}
              aria-label="Rows per page"
            >
              {[10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size} per page
                </option>
              ))}
            </select>
          </label>
          <span aria-live="polite">
            Page {currentPage} of {pageCount}
          </span>
          <button
            type="button"
            className="rhff-icon-button"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="rhff-icon-button"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
