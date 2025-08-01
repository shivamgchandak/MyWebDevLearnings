import logo from './logo.svg';
import './App.css';
import Item from './components/Item';
import ItemDate from './components/ItemDate';
import Card from './components/Card';

function App() {
  // const itemTwoName = "Surfexel";

  const response =[
    {
      itemName:"name1",
      itemDate:"date1",
      itemMonth:"month1",
      itemYear:"year1"
    },
    {
      itemName:"name2",
      itemDate:"date2",
      itemMonth:"month2",
      itemYear:"year2"
    },
    {
      itemName:"name3",
      itemDate:"date3",
      itemMonth:"month3",
      itemYear:"year3"
    }
  ]
  return (
    <div>

    {/* {response.map((item, index) => (
        <div key={index}>
          <Item name={item.itemName}></Item>
          <ItemDate date={item.itemDate} month={item.itemMonth} year={item.itemYear}></ItemDate>
        </div>
      ))} */}

      <Card>
      <Item name ={response[0].itemName}>
        hello jee, mai name1 hu jee!
      </Item>
      <ItemDate date={response[0].itemDate} month={response[0].itemMonth} year={response[0].itemYear}></ItemDate>

      <Item name ={response[1].itemName}></Item>
      <ItemDate date={response[1].itemDate} month={response[1].itemMonth} year={response[1].itemYear}></ItemDate>

      <Item name={response[2].itemName}></Item>
      <ItemDate date={response[2].itemDate} month={response[2].itemMonth} year={response[2].itemYear}></ItemDate>

      <div className="App">Hello Jee</div>
      </Card>

    </div>
  );
}

export default App;
