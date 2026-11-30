import React from 'react'
import AdminHeader from '../component/AdminHeader'
import SideBar from '../component/SideBar'
import { faBook, faUsers } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,  Pie, PieChart} from 'recharts'
import { generateMockData, RechartsDevtools } from '@recharts/devtools'

function Dashboard() {
  //for bar chart
  const data = generateMockData(6, 823);

  // #region Sample data for pie chart
  const data01 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
  ];
  const data02 = [
    { name: 'A1', value: 100 },
    { name: 'A2', value: 300 },
    { name: 'B1', value: 100 },
    { name: 'B2', value: 80 },
    { name: 'B3', value: 40 },
    { name: 'B4', value: 30 },
    { name: 'B5', value: 50 },
    { name: 'C1', value: 100 },
    { name: 'C2', value: 200 },
    { name: 'D1', value: 150 },
    { name: 'D2', value: 50 },
  ];
  return (
    <>
      <AdminHeader />
      <div className='grid grid-cols-5'>

        {/* SIDEBAR */}
        <div className='col-span-1'>
          <SideBar />
        </div>

        {/* DASHBOARD CONTENT */}
        <div className='col-span-4'>
          {/* Overview Cards */}
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-10 p-10'>
            <div className='bg-blue-900 border border-blue-900 rounded-sm p-5 flex items-center justify-center gap-2'>
              <div className='text-white text-5xl'>
                <FontAwesomeIcon icon={faBook} />
              </div>
              <div>
                <p className="text-sm text-white">Books</p>
                <h2 className="text-3xl  text-white">100+</h2>
              </div>
            </div>

            <div className='bg-green-800 border border-green-800 rounded-sm p-5 flex items-center justify-center gap-2'>
              <div className='text-white text-5xl'>
                <FontAwesomeIcon icon={faUsers} />
              </div>
              <div>
                <p className="text-sm text-white">Users</p>
                <h2 className="text-4xl text-white">100+</h2>
              </div>
            </div>

            <div className='bg-yellow-500 border border-gray-200 rounded-sm p-5 flex items-center justify-center gap-2'>
              <div className='text-white text-5xl'>
                <FontAwesomeIcon icon={faUsers} />
              </div>
              <div>
                <p className="text-sm text-white">Employees</p>
                <h2 className="text-4xl text-white">100+</h2>
              </div>
            </div>

          </div>

          {/* Bar Chart & Pie Chart */}
          <div className='md:grid grid-cols-2 p-5'>
            <div className='col-span-1 text-center font-bold'>Book Purchase Ratio</div>
            <div className='col-span-1 text-center font-bold'>Growth Ratio -(Yearly)</div>
          </div>


          <div className='md:grid grid-cols-2 p-5 mt-10'>
            {/* Book Purchase Ratio - BAR CHART */}
            <div className='text-center'>
              <ResponsiveContainer width={'100%'} height={'300'}>
                <BarChart
                  responsive
                  data={data}
                  margin={{
                    top: 5,
                    right: 0,
                    left: 0,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid />
                  <XAxis dataKey="label" />
                  <YAxis width="auto" />
                  <Tooltip />
                  <Legend />
                  <Bar fill={"#8884d8"} dataKey="x" radius={[10, 10, 0, 0]} />
                  <Bar fill={"#82ca9d"} dataKey="y" radius={[10, 10, 0, 0]} />
                  <RechartsDevtools />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Growth Ratio- PIE CHART */}
            <div className='text-center'>
              <ResponsiveContainer>
                <PieChart
                  responsive
                >
                  <Pie
                    data={data01}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius="50%"
                    fill="#8884d8"
                    stroke="white"
                  />
                  <Pie
                    data={data02}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius="60%"
                    outerRadius="80%"
                    fill="#82ca9d"
                    stroke="white"
                    label
                  />
                  <Tooltip/>
                  <RechartsDevtools />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </>
  )
}

export default Dashboard