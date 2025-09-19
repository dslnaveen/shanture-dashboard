import React, {useState, useEffect} from 'react'
import axios from 'axios'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const AnalyticsDashboard = () => {
  const [startDate, setStartDate] = useState(new Date('2023-01-01'))
  const [endDate, setEndDate] = useState(new Date())
  const [revenue, setRevenue] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/analytics/revenue`,
        {
          params: {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
          },
        },
      )

      setRevenue(res.data.totalRevenue)
    }
    fetchData()
  }, [startDate, endDate])

  return (
    <div style={{padding: '2rem'}}>
      <h2>Sales Analytics Dashboard</h2>
      <div style={{marginBottom: '1rem'}}>
        <DatePicker
          selected={startDate}
          onChange={date => setStartDate(date)}
        />
        <DatePicker selected={endDate} onChange={date => setEndDate(date)} />
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={[{name: 'Total Revenue', value: revenue}]}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AnalyticsDashboard
