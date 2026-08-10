import React from 'react';
import Card from '../components/Card/Card';
import Table from '../components/Table/Table';

const Passes = () => {
  const columns = [
    { header: 'Pass ID', accessor: 'id' },
    { header: 'Holder', accessor: 'holder' },
    { header: 'Type', accessor: 'type' },
    { header: 'Check In', accessor: 'checkIn' },
    { header: 'Check Out', accessor: 'checkOut' },
    { header: 'Status', cell: (row) => <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span> }
  ];

  const data = [
    { id: 'P-9921', holder: 'John Doe', type: 'Cargo', checkIn: '08:00 AM', checkOut: '17:00 PM', status: 'Active' },
    { id: 'P-9922', holder: 'Mike Ross', type: 'Visitor', checkIn: '09:15 AM', checkOut: 'Pending', status: 'Active' },
  ];

  return (
    <div className="page-container">
      <h2 style={{ marginBottom: '2rem' }}>Passes Log</h2>
      <Card>
        <Table columns={columns} data={data} />
      </Card>
    </div>
  );
};

export default Passes;
