
import React, { useEffect, useState } from 'react';
import {
    formatDate,
    sortData,
    getNestedValue,
    renderPagination
} from '../../Utills/index.jsx';

import BootButton from 'react-bootstrap/Button';
import { Form } from 'react-bootstrap';
import { ArrowUpDown, ArrowUpAZ, ArrowDownAZ } from "lucide-react"

import './style.css';

function Table({
    columns = [],
    data = [],
    actions = [],
    sortable = false,
    selectable = false,
    selectedRows,
    setSelectedRows,
    handleRowClick,
    pagination = false,
    limit,
    setLimit,
    totalQuantity,
    currentPage,
    setCurrentPage,
}) {

    const [sortedData, setSortedData] = useState([]);
    const [sortDirection, setSortDirection] = useState({});

    useEffect(() => {
        setSortedData(data || []);
    }, [data]);

    // Sorting
    const handleSort = (key) => {
        const newDirection =
            sortDirection[key] === 'asc' ? 'desc' : 'asc';

        setSortDirection({
            ...sortDirection,
            [key]: newDirection
        });

        setSortedData(sortData(data, key, newDirection));
    };

    // Row selection
    const handleRowSelection = (rowIndex) => {
        const newSelectedRows = new Set(selectedRows || []);

        if (newSelectedRows.has(rowIndex)) {
            newSelectedRows.delete(rowIndex);
        } else {
            newSelectedRows.add(rowIndex);
        }

        setSelectedRows(newSelectedRows);
    };

    // Select all
    const handleSelectAll = () => {
        const allSelected =
            sortedData.length > 0 &&
            sortedData.every((_, index) =>
                selectedRows?.has(index)
            );

        if (allSelected) {
            setSelectedRows(new Set());
        } else {
            setSelectedRows(
                new Set(sortedData.map((_, index) => index))
            );
        }
    };

    // Render sorting icon
    const renderSortIcon = (key) => {
        if (sortDirection[key] === 'asc') {
            return <ArrowDownAZ />;
        }

        if (sortDirection[key] === 'desc') {
            return <ArrowUpAZ />;
        }

        return <ArrowUpDown />;
    };

    // Render table headers
    const renderHeaders = () => {
        return columns.map((column) => (
            <th
                key={column.key}
                style={column.style}
                className="table-head-row"
            >
                <div className="table-header-content">
                    <span>{column.name}</span>

                    {sortable && (
                        <button
                            type="button"
                            className="table-sort-btn"
                            onClick={() => handleSort(column.key)}
                            aria-label={`Sort by ${column.name}`}
                        >
                            {renderSortIcon(column.key)}
                        </button>
                    )}
                </div>
            </th>
        ));
    };

    // Render table rows
    const renderRows = () => {

        if (!sortedData.length) {
            return (
                <tr>
                    <td
                        colSpan={
                            columns.length +
                            actions.length +
                            (selectable ? 1 : 0)
                        }
                        className="empty-table"
                    >
                        <div className="empty-table-content">
                            No Records Found
                        </div>
                    </td>
                </tr>
            );
        }

        return sortedData.map((row, index) => (
            <tr
                key={row.id ?? row._id ?? index}
                className={handleRowClick ? "clickable-row" : ""}
                onClick={() => handleRowClick?.(row, index)}
            >

                {/* Selection */}
                {selectable && (
                    <td className="table-checkbox-cell">
                        <input
                            type="checkbox"
                            className="custom-checkbox"
                            checked={selectedRows?.has(index) || false}
                            onClick={e => e.stopPropagation()}
                            onChange={() => handleRowSelection(index)}
                        />
                    </td>
                )}

                {/* Columns */}
                {columns.map((column) => {

                    let value = getNestedValue(row, column.key);

                    if (
                        column.key === 'date' ||
                        column.key === 'createdAt'
                    ) {
                        value = value
                            ? formatDate(value, 'D/M/YY')
                            : '-';
                    }

                    return (
                        <td
                            key={column.key}
                            style={column.style}
                        >
                            {value ?? '-'}
                        </td>
                    );
                })}

                {/* Actions */}
                {actions.map((action, actionIndex) => {

                    const btnTitle =
                        action.name === 'Status'
                            ? (row.status ? 'Hide' : 'Show')
                            : action.name;

                    const btnVariant =
                        action.name === 'Status'
                            ? (row.status
                                ? 'outline-secondary'
                                : 'outline-primary')
                            : action.variant;

                    return (
                        <td key={actionIndex}>
                            <BootButton
                                size="sm"
                                className={action.className}
                                variant={btnVariant}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    action.handler(row, index);
                                }}
                            >
                                {btnTitle}
                            </BootButton>
                        </td>
                    );
                })}

            </tr>
        ));
    };

    const allSelected =
        sortedData.length > 0 &&
        sortedData.every((_, index) =>
            selectedRows?.has(index)
        );

    return (
        <div className="custom-table-container">

            {/* Table */}
            <div className="table-responsive">

                <table className="table custom-table">
                    <thead>
                        <tr>

                            {/* Select all */}
                            {selectable && (
                                <th className="table-head-row" style={{ width: '5%' }}>
                                    <input
                                        type="checkbox"
                                        className="custom-checkbox"
                                        checked={allSelected}
                                        onChange={handleSelectAll}
                                        aria-label="Select all rows"
                                    />
                                </th>
                            )}

                            {renderHeaders()}

                            {/* Action headers */}
                            {actions.map((action, index) => (
                                <th
                                    key={index}
                                    style={action.style}
                                    className="table-head-row"
                                >
                                    {action.name}
                                </th>
                            ))}

                        </tr>
                    </thead>

                    <tbody>
                        {renderRows()}
                    </tbody>

                </table>

            </div>

            {/* Pagination */}
            {pagination && (
                <div className="table-pagination">

                    <div className="table-pagination-info">

                        <div className="total-records">
                            <span>Total Records</span>
                            <strong>{totalQuantity}</strong>
                        </div>

                        <div className="records-per-page">
                            <span>Records per page</span>

                            <Form.Select
                                size="sm"
                                value={limit}
                                onChange={e => setLimit(Number(e.target.value))}
                            >
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                            </Form.Select>
                        </div>

                    </div>

                    <div className="pagination-controls">
                        {renderPagination(
                            totalQuantity,
                            limit,
                            currentPage,
                            setCurrentPage
                        )}
                    </div>

                </div>
            )}

        </div>
    );
}

export default Table;