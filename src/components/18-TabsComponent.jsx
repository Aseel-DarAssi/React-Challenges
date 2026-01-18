import { useState } from 'react';

const TabsComponent = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 1, title: 'Home', content: 'Welcome to the homepage! Here you can find an overview of the site.' },
    { id: 2, title: 'About', content: 'This section explains details about the project and how to use it.' },
    { id: 3, title: 'Reviews', content: 'Here you can read user feedback and comments about our service.' }
  ];

  return (
    <div>
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              backgroundColor: activeTab === tab.id ? '#ddd' : '#fff',
              marginRight: '5px',
              padding: '8px'
            }}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className="tab-content" style={{ marginTop: '15px' }}>
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default TabsComponent;
