import { useState } from 'react';
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  StatusBar,
  Alert,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';

// Sample initial data with more items
const initialDishes = [
  { id: '1', name: 'Spring Rolls', price: '$8.99', course: 'starter', available: true },
  { id: '2', name: 'Garlic Bread', price: '$6.99', course: 'starter', available: true },
  { id: '3', name: 'Chicken Wings', price: '$9.99', course: 'starter', available: true },
  { id: '4', name: 'Burger & Chips', price: '$12.99', course: 'main', available: true },
  { id: '5', name: 'Steak', price: '$24.99', course: 'main', available: true },
  { id: '6', name: 'Grilled Salmon', price: '$18.99', course: 'main', available: true },
  { id: '7', name: 'Chocolate Cake', price: '$7.99', course: 'dessert', available: true },
  { id: '8', name: 'Ice Cream', price: '$5.99', course: 'dessert', available: true },
  { id: '9', name: 'Coca Cola', price: '$2.99', course: 'drink', available: true },
  { id: '10', name: 'Coffee', price: '$2.49', course: 'drink', available: true },
  { id: '11', name: 'Beer', price: '$4.99', course: 'drink', available: true },
];

const initialReservations = [
  { id: '1', customerName: 'John Doe', date: '2024-01-15', time: '19:00', guests: 2, status: 'confirmed' },
  { id: '2', customerName: 'Jane Smith', date: '2024-01-16', time: '20:00', guests: 4, status: 'pending' },
];

// Main App Component
export default function App() {
  const [dishes, setDishes] = useState(initialDishes);
  const [reservations, setReservations] = useState(initialReservations);
  const [currentScreen, setCurrentScreen] = useState('Welcome');
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingDish, setEditingDish] = useState(null);

  // Navigation function
  const navigate = (screen) => {
    setCurrentScreen(screen);
  };

  // Calculate average prices by course
  const calculateAveragePrices = () => {
    const courses = {};
    
    const validDishes = dishes.filter(dish => {
      const price = parseFloat(dish.price.replace('$', ''));
      return !isNaN(price) && dish.available;
    });

    validDishes.forEach(dish => {
      if (!courses[dish.course]) {
        courses[dish.course] = {
          total: 0,
          count: 0,
          average: 0
        };
      }
      const price = parseFloat(dish.price.replace('$', ''));
      courses[dish.course].total += price;
      courses[dish.course].count += 1;
    });

    Object.keys(courses).forEach(course => {
      if (courses[course].count > 0) {
        courses[course].average = (courses[course].total / courses[course].count).toFixed(2);
      } else {
        courses[course].average = '0.00';
      }
    });

    return courses;
  };

  // Render different screens
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Welcome':
        return <WelcomeScreen navigate={navigate} averagePrices={calculateAveragePrices()} />;
      case 'SignUp':
        return <SignUpScreen navigate={navigate} />;
      case 'Login':
        return <LoginScreen navigate={navigate} />;
      case 'Menu':
        return <MenuScreen navigate={navigate} dishes={dishes} />;
      case 'FilteredMenu':
        return <FilteredMenuScreen navigate={navigate} dishes={dishes} />;
      case 'Chefs':
        return <ChefsScreen navigate={navigate} dishes={dishes} setEditingDish={setEditingDish} />;
      case 'Reservation':
        return <ReservationScreen navigate={navigate} reservations={reservations} setReservations={setReservations} />;
      case 'Cart':
        return <CartScreen navigate={navigate} />;
      case 'AdminLogin':
        return <AdminLoginScreen navigate={navigate} setIsAdmin={setIsAdmin} />;
      case 'AdminDashboard':
        return <AdminDashboard navigate={navigate} dishes={dishes} setDishes={setDishes} reservations={reservations} setReservations={setReservations} />;
      case 'MenuManagement':
        return <MenuManagementScreen navigate={navigate} dishes={dishes} setDishes={setDishes} />;
      default:
        return <WelcomeScreen navigate={navigate} averagePrices={calculateAveragePrices()} />;
    }
  };

  return (
    <View style={styles.appContainer}>
      {renderScreen()}
    </View>
  );
}

// Welcome Screen Component
const WelcomeScreen = ({ navigate, averagePrices }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.offerText}>What We Offer</Text>
        <View style={styles.authButtons}>
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => navigate('Login')}
          >
            <Text style={styles.loginButtonText}>Log in</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.signupButton}
            onPress={() => navigate('SignUp')}
          >
            <Text style={styles.signupButtonText}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.mainContent}>
        <Text style={styles.welcomeText}>Welcome to the World of Food</Text>
        
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>FOOD</Text>
          </View>
        </View>

        {/* Average Prices Section */}
        <View style={styles.averagePricesContainer}>
          <Text style={styles.averagePricesTitle}>Average Prices by Course</Text>
          
          {Object.keys(averagePrices).length > 0 ? (
            <View style={styles.averagePricesGrid}>
              {Object.entries(averagePrices).map(([course, data]) => (
                <View key={course} style={styles.averagePriceItem}>
                  <Text style={styles.courseName}>
                    {course.charAt(0).toUpperCase() + course.slice(1)}s
                  </Text>
                  <Text style={styles.averagePrice}>${data.average}</Text>
                  <Text style={styles.itemCount}>({data.count} items)</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.noDataText}>No menu items available</Text>
          )}
        </View>

        {/* Navigation Buttons */}
        <View style={styles.navigationContainer}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigate('Menu')}
          >
            <Text style={styles.menuButtonText}>View Full Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => navigate('FilteredMenu')}
          >
            <Text style={styles.filterButtonText}>Filter by Course</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.chefButton}
            onPress={() => navigate('Chefs')}
          >
            <Text style={styles.chefButtonText}>Chef's Page</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.adminButton}
            onPress={() => navigate('AdminLogin')}
          >
            <Text style={styles.adminButtonText}>Chef Admin</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

// Menu Screen Component
const MenuScreen = ({ navigate, dishes }) => {
  const dishesByCourse = dishes.reduce((acc, dish) => {
    if (dish.available) {
      acc[dish.course] = acc[dish.course] || [];
      acc[dish.course].push(dish);
    }
    return acc;
  }, {});

  const renderMenuItem = (item) => (
    <View key={item.id} style={styles.menuItemCard}>
      <View style={styles.menuItemContent}>
        <View style={styles.menuItemText}>
          <Text style={styles.menuItemName}>{item.name}</Text>
          <Text style={styles.menuItemCourse}>{item.course.toUpperCase()}</Text>
        </View>
        <Text style={styles.menuItemPrice}>{item.price}</Text>
      </View>
      <View style={styles.menuItemActions}>
        <TouchableOpacity 
          style={styles.orderButton} 
          onPress={() => Alert.alert('Order Added', `${item.name} added to cart!`)}
        >
          <Text style={styles.orderButtonText}>Order</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.reserveButton}
          onPress={() => navigate('Reservation')}
        >
          <Text style={styles.reserveButtonText}>Reserve</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.menuContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backButtonText}>← Home</Text>
      </TouchableOpacity>

      <Text style={styles.menuTitle}>Our Delicious Menu</Text>

      {Object.entries(dishesByCourse).map(([course, dishList]) => (
        <View key={course} style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>
            {course.charAt(0).toUpperCase() + course.slice(1)}s
          </Text>
          <View style={styles.menuGrid}>
            {dishList.map(item => renderMenuItem(item))}
          </View>
        </View>
      ))}

      <View style={styles.menuBottomNav}>
        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => navigate('Cart')}
        >
          <Text style={styles.cartButtonText}>View Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Chefs Screen Component
const ChefsScreen = ({ navigate, dishes, setEditingDish }) => {
  const [dishName, setDishName] = useState('');

  const handleViewDish = () => {
    const dish = dishes.find(d => d.name.toLowerCase() === dishName.toLowerCase().trim());
    if (dish) {
      setEditingDish(dish); 
      Alert.alert('Dish Found', `Now editing: ${dish.name}`);
    } else {
      Alert.alert('Not Found', 'Dish not found. Please check the name.');
    }
    setDishName('');
  };

  return (
    <ScrollView style={styles.chefsContainer}>
      <View style={styles.chefsHeader}>
        <View style={styles.chefsLogo}>
          <Text style={styles.chefsLogoText}>👨‍🍳</Text>
        </View>
        <View style={styles.chefsHeaderText}>
          <Text style={styles.chefsHeaderTitle}>Chef's Corner</Text>
          <Text style={styles.chefsHeaderSubtitle}>Professional Kitchen Management</Text>
        </View>
      </View>

      <View style={styles.chefsContent}>
        {/* Quick Search Section */}
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Quick Dish Search</Text>
          <TextInput
            style={styles.chefsInput}
            placeholder="Enter dish name to edit..."
            placeholderTextColor="#999"
            value={dishName}
            onChangeText={setDishName}
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleViewDish}>
            <Text style={styles.searchButtonText}>Find & Edit Dish</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions Section */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigate('MenuManagement')}
            >
              <Text style={styles.quickActionIcon}>📋</Text>
              <Text style={styles.quickActionText}>Manage Menu</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigate('AdminLogin')}
            >
              <Text style={styles.quickActionIcon}>⚙️</Text>
              <Text style={styles.quickActionText}>Admin Panel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigate('Menu')}
            >
              <Text style={styles.quickActionIcon}>👀</Text>
              <Text style={styles.quickActionText}>View Menu</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => navigate('FilteredMenu')}
            >
              <Text style={styles.quickActionIcon}>🔍</Text>
              <Text style={styles.quickActionText}>Filter Menu</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Statistics Section */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Menu Overview</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{dishes.length}</Text>
              <Text style={styles.statLabel}>Total Dishes</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                {dishes.filter(d => d.available).length}
              </Text>
              <Text style={styles.statLabel}>Available</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                {dishes.filter(d => !d.available).length}
              </Text>
              <Text style={styles.statLabel}>Unavailable</Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.backChefButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backChefButtonText}>← Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

// Filtered Menu Screen Component
const FilteredMenuScreen = ({ navigate, dishes }) => {
  const [selectedCourse, setSelectedCourse] = useState('all');
  
  const courses = ['all', 'starter', 'main', 'dessert', 'drink'];
  
  const filteredDishes = selectedCourse === 'all' 
    ? dishes.filter(dish => dish.available)
    : dishes.filter(dish => dish.course === selectedCourse && dish.available);

  const renderMenuItem = (item) => (
    <View key={item.id} style={styles.filteredMenuItem}>
      <View style={styles.filteredMenuItemContent}>
        <View style={styles.filteredMenuItemInfo}>
          <Text style={styles.filteredMenuItemName}>{item.name}</Text>
          <Text style={styles.filteredMenuItemCourse}>{item.course.toUpperCase()}</Text>
        </View>
        <Text style={styles.filteredMenuItemPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity 
        style={styles.filteredOrderButton} 
        onPress={() => Alert.alert('Order Added', `${item.name} added to cart!`)}
      >
        <Text style={styles.filteredOrderButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.filteredMenuContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backButtonText}>← Home</Text>
      </TouchableOpacity>

      <Text style={styles.filteredMenuTitle}>Filter Menu by Course</Text>

      {/* Course Filter Buttons */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.courseFilterContainer}>
        {courses.map(course => (
          <TouchableOpacity
            key={course}
            style={[
              styles.courseFilterButton,
              selectedCourse === course && styles.courseFilterButtonActive
            ]}
            onPress={() => setSelectedCourse(course)}
          >
            <Text style={[
              styles.courseFilterText,
              selectedCourse === course && styles.courseFilterTextActive
            ]}>
              {course === 'all' ? 'All Courses' : course.charAt(0).toUpperCase() + course.slice(1) + 's'}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results Count */}
      <View style={styles.resultsCount}>
        <Text style={styles.resultsText}>
          {filteredDishes.length} {filteredDishes.length === 1 ? 'item' : 'items'} found
          {selectedCourse !== 'all' && ` in ${selectedCourse}s`}
        </Text>
      </View>

      {/* Filtered Dishes */}
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderMenuItem(item)}
        style={styles.filteredList}
        contentContainerStyle={styles.filteredListContent}
      />

      <View style={styles.menuBottomNav}>
        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => navigate('Cart')}
        >
          <Text style={styles.cartButtonText}>View Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Menu Management Screen
const MenuManagementScreen = ({ navigate, dishes, setDishes }) => {
  const [newDishName, setNewDishName] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('');
  const [newDishCourse, setNewDishCourse] = useState('starter');

  const courses = ['starter', 'main', 'dessert', 'drink'];

  const handleAddDish = () => {
    if (!newDishName || !newDishPrice) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const newDish = {
      id: Date.now().toString(),
      name: newDishName,
      price: `$${parseFloat(newDishPrice).toFixed(2)}`,
      course: newDishCourse,
      available: true
    };

    setDishes(prevDishes => [...prevDishes, newDish]);
    Alert.alert('Success', 'Dish added successfully!');
    
    setNewDishName('');
    setNewDishPrice('');
    setNewDishCourse('starter');
  };

  const handleRemoveDish = (dishId) => {
    Alert.alert(
      'Remove Dish',
      'Are you sure you want to remove this dish from the menu?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            setDishes(prevDishes => prevDishes.filter(dish => dish.id !== dishId));
            Alert.alert('Success', 'Dish removed from menu');
          }
        }
      ]
    );
  };

  const toggleDishAvailability = (dishId) => {
    setDishes(dishes.map(dish => 
      dish.id === dishId ? { ...dish, available: !dish.available } : dish
    ));
  };

  return (
    <ScrollView style={styles.menuManagementContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigate('AdminDashboard')}
      >
        <Text style={styles.backButtonText}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.menuManagementTitle}>Menu Management</Text>

      {/* Add New Dish Form */}
      <View style={styles.addDishForm}>
        <Text style={styles.formTitle}>Add New Dish</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Dish Name"
          placeholderTextColor="#999"
          value={newDishName}
          onChangeText={setNewDishName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Price (e.g., 12.99)"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={newDishPrice}
          onChangeText={setNewDishPrice}
        />
        
        <View style={styles.courseSelection}>
          <Text style={styles.courseLabel}>Select Course:</Text>
          <View style={styles.courseButtons}>
            {courses.map((courseOption) => (
              <TouchableOpacity
                key={courseOption}
                style={[
                  styles.courseOptionButton,
                  newDishCourse === courseOption && styles.courseOptionButtonActive
                ]}
                onPress={() => setNewDishCourse(courseOption)}
              >
                <Text style={[
                  styles.courseOptionText,
                  newDishCourse === courseOption && styles.courseOptionTextActive
                ]}>
                  {courseOption.charAt(0).toUpperCase() + courseOption.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <TouchableOpacity style={styles.addButton} onPress={handleAddDish}>
          <Text style={styles.addButtonText}>Add Dish to Menu</Text>
        </TouchableOpacity>
      </View>

      {/* Current Menu Items */}
      <View style={styles.currentMenuSection}>
        <Text style={styles.sectionTitle}>Current Menu Items ({dishes.length})</Text>
        
        {dishes.map((item) => (
          <View key={item.id} style={styles.managementDishItem}>
            <View style={styles.dishInfo}>
              <Text style={styles.dishName}>{item.name}</Text>
              <Text style={styles.dishDetails}>{item.price} • {item.course.toUpperCase()}</Text>
              <Text style={[
                styles.availability, 
                item.available ? styles.available : styles.unavailable
              ]}>
                {item.available ? 'AVAILABLE' : 'UNAVAILABLE'}
              </Text>
            </View>
            <View style={styles.managementActions}>
              <TouchableOpacity 
                style={[
                  styles.toggleButton, 
                  item.available ? styles.makeUnavailable : styles.makeAvailable
                ]}
                onPress={() => toggleDishAvailability(item.id)}
              >
                <Text style={styles.toggleButtonText}>
                  {item.available ? 'Disable' : 'Enable'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.removeButton}
                onPress={() => handleRemoveDish(item.id)}
              >
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// Admin Dashboard Component
const AdminDashboard = ({ navigate, dishes, setDishes, reservations, setReservations }) => {
  return (
    <ScrollView style={styles.adminContainer}>
      <Text style={styles.adminTitle}>Chef Admin Dashboard</Text>
      
      <View style={styles.adminSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigate('MenuManagement')}
          >
            <Text style={styles.actionButtonText}>Manage Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => Alert.alert('Coming Soon', 'Reservation management coming soon!')}
          >
            <Text style={styles.actionButtonText}>Manage Reservations</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigate('MenuManagement')}
          >
            <Text style={styles.actionButtonText}>Add New Dish</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.adminSection}>
        <Text style={styles.sectionTitle}>Today's Overview</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{dishes.length}</Text>
            <Text style={styles.statLabel}>Total Dishes</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{reservations.length}</Text>
            <Text style={styles.statLabel}>Reservations</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {reservations.filter(r => r.status === 'pending').length}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backButtonText}>← Log Out / Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

// Admin Login Screen
const AdminLoginScreen = ({ navigate, setIsAdmin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleAdminLogin = () => {
    if (username === 'chef' && password === 'chef123') {
      setIsAdmin(true);
      navigate('AdminDashboard');
    } else {
      Alert.alert('Error', 'Invalid admin credentials');
    }
  };

  return (
    <View style={styles.adminLoginContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.formContainer}>
        <Text style={styles.adminTitle}>Chef Admin Login</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        <TouchableOpacity style={styles.primaryButton} onPress={handleAdminLogin}>
          <Text style={styles.primaryButtonText}>Login as Chef</Text>
        </TouchableOpacity>
        
        <Text style={styles.demoCredentials}>
          Demo: chef / chef123
        </Text>
      </View>
    </View>
  );
};

// Cart Screen Component
const CartScreen = ({ navigate }) => {
  const [quantities, setQuantities] = useState({
    starter: 1,
    main: 1,
    dessert: 0,
    drink: 0
  });

  const itemPrices = {
    starter: 8.99,
    main: 15.99,
    dessert: 6.99,
    drink: 3.49
  };

  const updateQuantity = (item, change) => {
    setQuantities(prev => ({
      ...prev,
      [item]: Math.max(0, prev[item] + change)
    }));
  };

  const calculateTotal = () => {
    let total = 0;
    for (const key in quantities) {
      total += quantities[key] * itemPrices[key];
    }
    return total.toFixed(2);
  };
  
  const handleOrder = () => {
    if (calculateTotal() > 0) {
      Alert.alert('Order Placed!', `Your total is $${calculateTotal()}. Thank you for your order!`);
      setQuantities({ starter: 0, main: 0, dessert: 0, drink: 0 });
      navigate('Menu');
    } else {
      Alert.alert('Empty Cart', 'Please add items to your cart before ordering.');
    }
  };

  const renderCartItem = (key, name, price) => (
    <View style={styles.cartSection} key={key}>
      <Text style={styles.cartSectionTitle}>{name}</Text>
      <Text style={styles.cartItem}>Price: ${price.toFixed(2)}</Text>
      <View style={styles.quantityControls}>
        <TouchableOpacity 
          style={styles.quantityButton}
          onPress={() => updateQuantity(key, -1)}
        >
          <Text style={styles.quantityButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantityText}>{quantities[key]}</Text>
        <TouchableOpacity 
          style={styles.quantityButton}
          onPress={() => updateQuantity(key, 1)}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.cartContainer}>
      <Text style={styles.cartTitle}>Your Order Cart</Text>
      
      <ScrollView contentContainerStyle={styles.cartScrollContent}>
        {renderCartItem('starter', 'Starters', itemPrices.starter)}
        {renderCartItem('main', 'Main Courses', itemPrices.main)}
        {renderCartItem('dessert', 'Desserts', itemPrices.dessert)}
        {renderCartItem('drink', 'Drinks', itemPrices.drink)}
      </ScrollView>
      
      <View style={styles.totalBox}>
        <Text style={styles.totalText}>Total: </Text>
        <Text style={styles.totalAmount}>${calculateTotal()}</Text>
      </View>

      <View style={styles.cartActions}>
        <TouchableOpacity style={styles.cartOrderButton} onPress={handleOrder}>
          <Text style={styles.cartOrderButtonText}>Place Order</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.cartReserveButton}
          onPress={() => navigate('Reservation')}
        >
          <Text style={styles.cartReserveButtonText}>Reserve Table</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.backCartButton}
        onPress={() => navigate('Menu')}
      >
        <Text style={styles.backCartButtonText}>Back to Menu</Text>
      </TouchableOpacity>
    </View>
  );
};

// Simple Sign Up Screen
const SignUpScreen = ({ navigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    if (name && email && password) {
      Alert.alert('Success', `Account created for ${name}!`);
      navigate('Login');
    } else {
      Alert.alert('Error', 'Please fill in all fields.');
    }
  };

  return (
    <View style={styles.signupContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.formContainer}>
        <Text style={styles.signupTitle}>Create Account</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        <TouchableOpacity style={styles.signupButtonLarge} onPress={handleSignUp}>
          <Text style={styles.signupButtonLargeText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Simple Login Screen
const LoginScreen = ({ navigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email === 'user@food.com' && password === 'password') {
      Alert.alert('Success', 'Logged in as User!');
      navigate('Menu');
    } else {
      Alert.alert('Error', 'Invalid credentials. Use: user@food.com / password');
    }
  };

  return (
    <View style={styles.loginContainer}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.formContainer}>
        <Text style={styles.loginTitle}>Welcome Back</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Email (user@food.com)"
          placeholderTextColor="#999"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Password (password)"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        <TouchableOpacity style={styles.loginButtonLarge} onPress={handleLogin}>
          <Text style={styles.loginButtonLargeText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Simple Reservation Screen
const ReservationScreen = ({ navigate, reservations, setReservations }) => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [contact, setContact] = useState('');
  const [guests, setGuests] = useState('');

  const handleReservation = () => {
    if (!date || !time || !contact || !guests || isNaN(parseInt(guests))) {
      Alert.alert('Error', 'Please fill in all fields correctly');
      return;
    }

    const newReservation = {
      id: Date.now().toString(),
      customerName: contact,
      date,
      time,
      guests: parseInt(guests),
      status: 'pending'
    };

    setReservations(prevReservations => [...prevReservations, newReservation]);
    Alert.alert('Success', 'Reservation submitted successfully! Awaiting confirmation.');
    navigate('Welcome');
  };

  return (
    <View style={styles.reservationContainer}>
      <Text style={styles.reservationTitle}>Make a Reservation</Text>
      
      <View style={styles.reservationForm}>
        <TextInput
          style={styles.reservationInput}
          placeholder="Your Name"
          placeholderTextColor="#999"
          value={contact}
          onChangeText={setContact}
        />
        
        <TextInput
          style={styles.reservationInput}
          placeholder="Date (YYYY-MM-DD)"
          placeholderTextColor="#999"
          value={date}
          onChangeText={setDate}
        />
        
        <TextInput
          style={styles.reservationInput}
          placeholder="Time (HH:MM)"
          placeholderTextColor="#999"
          value={time}
          onChangeText={setTime}
        />
        
        <TextInput
          style={styles.reservationInput}
          placeholder="Number of Guests"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={guests}
          onChangeText={setGuests}
        />
        
        <TouchableOpacity style={styles.reserveFinalButton} onPress={handleReservation}>
          <Text style={styles.reserveFinalButtonText}>Make Reservation</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.backReservationButton}
        onPress={() => navigate('Welcome')}
      >
        <Text style={styles.backReservationButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

// Complete Styles
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#1e3a8a',
  },
  offerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  authButtons: {
    flexDirection: 'row',
  },
  loginButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#3b82f6',
    borderRadius: 5,
    marginRight: 10,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  signupButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#f59e0b',
    borderRadius: 5,
  },
  signupButtonText: {
    color: '#1e3a8a',
    fontWeight: 'bold',
  },
  mainContent: {
    padding: 20,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#1e3a8a',
    textAlign: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f59e0b',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  navigationContainer: {
    width: '100%',
    padding: 20,
    alignItems: 'stretch',
    gap: 15,
  },
  menuButton: {
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  filterButton: {
    backgroundColor: '#8b5cf6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  filterButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chefButton: {
    backgroundColor: '#6b46c1',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  chefButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  adminButton: {
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  adminButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Average Prices Styles
  averagePricesContainer: {
    backgroundColor: '#f8fafc',
    padding: 20,
    borderRadius: 15,
    margin: 20,
    width: '90%',
    elevation: 3,
  },
  averagePricesTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'center',
    marginBottom: 15,
  },
  averagePricesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  averagePriceItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    minWidth: '45%',
    margin: 5,
    elevation: 2,
  },
  courseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 5,
  },
  averagePrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10b981',
  },
  itemCount: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  noDataText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 16,
    marginTop: 20,
  },

  // Menu Styles
  menuContainer: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  backButton: {
    padding: 15,
    backgroundColor: '#3b82f6',
    margin: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  menuTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#065f46',
    padding: 20,
    textAlign: 'center',
  },
  menuSection: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  menuSectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#047857',
    borderBottomWidth: 2,
    borderBottomColor: '#34d399',
    paddingBottom: 5,
    marginBottom: 15,
  },
  menuGrid: {
    gap: 12,
  },
  menuItemCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  menuItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  menuItemText: {
    flex: 1,
  },
  menuItemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  menuItemCourse: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  menuItemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  menuItemActions: {
    flexDirection: 'row',
    gap: 10,
  },
  orderButton: {
    backgroundColor: '#f59e0b',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    flex: 1,
  },
  orderButtonText: {
    color: '#1e3a8a',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  reserveButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    flex: 1,
  },
  reserveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  menuBottomNav: {
    padding: 20,
    alignItems: 'center',
  },
  cartButton: {
    backgroundColor: '#dc2626',
    padding: 15,
    borderRadius: 10,
    minWidth: 200,
    alignItems: 'center',
  },
  cartButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Chefs Screen Styles
  chefsContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  chefsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#6b46c1',
  },
  chefsLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  chefsLogoText: {
    fontSize: 24,
  },
  chefsHeaderText: {
    flex: 1,
  },
  chefsHeaderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  chefsHeaderSubtitle: {
    fontSize: 14,
    color: '#e9d5ff',
    marginTop: 2,
  },
  chefsContent: {
    flex: 1,
    padding: 20,
  },
  searchSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 15,
  },
  chefsInput: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#f9fafb',
    color: '#1f2937',
  },
  searchButton: {
    backgroundColor: '#f59e0b',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  searchButtonText: {
    color: '#1e3a8a',
    fontWeight: 'bold',
    fontSize: 16,
  },
  quickActions: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionButton: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    minWidth: '45%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  statsSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6b46c1',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  backChefButton: {
    margin: 20,
    padding: 12,
    backgroundColor: '#6b46c1',
    borderRadius: 8,
    alignItems: 'center',
  },
  backChefButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Filtered Menu Styles
  filteredMenuContainer: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  filteredMenuTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#065f46',
    padding: 20,
    textAlign: 'center',
  },
  courseFilterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  courseFilterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 25,
    marginRight: 10,
    elevation: 2,
  },
  courseFilterButtonActive: {
    backgroundColor: '#10b981',
  },
  courseFilterText: {
    color: '#374151',
    fontWeight: '600',
  },
  courseFilterTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  resultsCount: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#f0fdf4',
  },
  resultsText: {
    fontSize: 14,
    color: '#065f46',
    fontWeight: '500',
  },
  filteredList: {
    flex: 1,
  },
  filteredListContent: {
    padding: 20,
  },
  filteredMenuItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  filteredMenuItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  filteredMenuItemInfo: {
    flex: 1,
  },
  filteredMenuItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  filteredMenuItemCourse: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  filteredMenuItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  filteredOrderButton: {
    backgroundColor: '#10b981',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  filteredOrderButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },

  // Menu Management Styles
  menuManagementContainer: {
    flex: 1,
    backgroundColor: '#faf5ff',
    padding: 20,
  },
  menuManagementTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7c3aed',
    textAlign: 'center',
    marginBottom: 20,
  },
  addDishForm: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: '#fff',
    color: '#1f2937',
  },
  courseSelection: {
    marginBottom: 15,
  },
  courseLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },
  courseButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  courseOptionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  courseOptionButtonActive: {
    backgroundColor: '#7c3aed',
    borderColor: '#7c3aed',
  },
  courseOptionText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  courseOptionTextActive: {
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#7c3aed',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  currentMenuSection: {
    marginBottom: 20,
  },
  managementDishItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
  },
  dishInfo: {
    flex: 1,
  },
  dishName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  dishDetails: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  availability: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  available: {
    color: '#10b981',
    backgroundColor: '#d1fae5',
  },
  unavailable: {
    color: '#dc2626',
    backgroundColor: '#fee2e2',
  },
  managementActions: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleButton: {
    padding: 8,
    borderRadius: 5,
  },
  makeAvailable: {
    backgroundColor: '#10b981',
  },
  makeUnavailable: {
    backgroundColor: '#f59e0b',
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  removeButton: {
    backgroundColor: '#ef4444',
    padding: 8,
    borderRadius: 5,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Admin Styles
  adminContainer: {
    flex: 1,
    backgroundColor: '#eef2ff',
    padding: 20,
  },
  adminLoginContainer: {
    flex: 1,
    backgroundColor: '#eef2ff',
    padding: 20,
  },
  adminTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4338ca',
    marginBottom: 30,
    textAlign: 'center',
  },
  adminSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 3,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  actionButton: {
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10b981',
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 5,
  },

  // Form Styles
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  signupTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 30,
  },
  loginTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 30,
  },
  signupButtonLarge: {
    width: '100%',
    padding: 15,
    backgroundColor: '#f59e0b',
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  signupButtonLargeText: {
    color: '#1e3a8a',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginButtonLarge: {
    width: '100%',
    padding: 15,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonLargeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  primaryButton: {
    width: '100%',
    padding: 15,
    backgroundColor: '#4338ca',
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  demoCredentials: {
    marginTop: 15,
    color: '#6366f1',
    fontSize: 14,
    textAlign: 'center',
  },

  // Reservation Styles
  reservationContainer: {
    flex: 1,
    backgroundColor: '#374151',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reservationTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#f9fafb',
    marginBottom: 40,
  },
  reservationForm: {
    width: '100%',
    maxWidth: 400,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 5,
  },
  reservationInput: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: '#f9fafb',
    color: '#1f2937',
  },
  reserveFinalButton: {
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  reserveFinalButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backReservationButton: {
    marginTop: 30,
    padding: 12,
    backgroundColor: '#4b5563',
    borderRadius: 5,
  },
  backReservationButtonText: {
    color: '#fff',
    fontSize: 16,
  },

  // Cart Styles
  cartContainer: {
    flex: 1,
    backgroundColor: '#fef2f2',
    padding: 20,
  },
  cartTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 20,
    textAlign: 'center',
  },
  cartScrollContent: {
    paddingBottom: 20,
  },
  cartSection: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
    borderLeftWidth: 5,
    borderLeftColor: '#f87171',
  },
  cartSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 5,
  },
  cartItem: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 10,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 15,
    marginTop: 5,
  },
  quantityButton: {
    backgroundColor: '#fca5a5',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    color: '#dc2626',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fee2e2',
    borderRadius: 10,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f87171',
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#881111',
  },
  cartActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 15,
  },
  cartOrderButton: {
    flex: 1,
    backgroundColor: '#10b981',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cartOrderButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cartReserveButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cartReserveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  backCartButton: {
    alignSelf: 'center',
    marginTop: 20,
    padding: 12,
    backgroundColor: '#dc2626',
    borderRadius: 8,
  },
  backCartButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Login/Signup Containers
  signupContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  loginContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
});