import { memo } from "react";
import { Table, TablePaginationConfig, TableProps } from "antd";

interface TableAntdProps{
    columns: any[],
    dataSource: any[],
    pagination: TablePaginationConfig,
    setSortField: (field: string | undefined) => void,
    setSortOrder: (order: string | undefined) => void,
    setPagination: (pages: TablePaginationConfig) => void,
    rowKeyMethod?: (obj:any) => string,
    loading?: boolean
}

const TablePaginatedAntd = ({
    columns, 
    dataSource,
    pagination, 
    setSortField, 
    setSortOrder, 
    setPagination, 
    rowKeyMethod,
    loading
}: TableAntdProps) => {


    const handleTableChange: TableProps<any>['onChange'] = (
        newPagination,
        filter,
        sorter: any
    ) => {
        filter;
        if (sorter.field && sorter.order) {
            setSortField(sorter.field as string);
            setSortOrder(sorter.order === 'ascend' ? 'asc' : 'desc');
        } else {
            setSortField(undefined);
            setSortOrder(undefined);
        }
        if(newPagination){
            setPagination({
                ...pagination,
                ...newPagination,
            });
        }
    }
    
    return(
        <>
            <Table columns={columns}
                loading={loading} 
                dataSource={dataSource}
                onChange={(event, filter, sorter, extra) => handleTableChange(event, filter, sorter, extra)}
                pagination={pagination}
                rowKey={rowKeyMethod}
                className="custom-table"
                scroll={{y:350, x:700}}/>
        </>
    )
}

export default memo(TablePaginatedAntd);