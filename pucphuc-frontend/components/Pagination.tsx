"use client";

import React from "react";
import { Pagination as AntdPagination } from "antd";

interface Props {
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

const Pagination: React.FC<Props> = ({ current, pageSize, total, onChange }) => {
  return (
    <div className="flex justify-center mt-8">
      <AntdPagination
        current={current}
        pageSize={pageSize}
        total={total}
        onChange={onChange}
        showSizeChanger={false}
      />
    </div>
  );
};

export default Pagination;
