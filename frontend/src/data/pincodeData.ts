export interface PincodeMap {
  state: string;
  district: string;
  mandal: string;
  villages: { id: string; name: string }[];
}

export const lookupPincode = (pincode: string): PincodeMap => {
  const pin = pincode.trim();
  
  if (pin === '515001' || pin.startsWith('515')) {
    return {
      state: 'Andhra Pradesh',
      district: 'Anantapur',
      mandal: 'Anantapur Mandal',
      villages: [
        { id: 'v1', name: 'Ramapuram' },
        { id: 'v2', name: 'Kothapalli' },
        { id: 'v3', name: 'Dharmavaram' },
        { id: 'v4', name: 'Chennekothapalli' }
      ]
    };
  }
  
  if (pin === '500001' || pin.startsWith('500')) {
    return {
      state: 'Telangana',
      district: 'Hyderabad',
      mandal: 'Nampally Block',
      villages: [
        { id: 'v5', name: 'Somajiguda Village' },
        { id: 'v6', name: 'Nampally Village' },
        { id: 'v7', name: 'Begumpet' },
        { id: 'v8', name: 'Ameerpet Extension' }
      ]
    };
  }
  
  if (pin === '560001' || pin.startsWith('560')) {
    return {
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      mandal: 'Bangalore North',
      villages: [
        { id: 'v9', name: 'Malleshwaram Ward' },
        { id: 'v10', name: 'Hebbal Village' },
        { id: 'v11', name: 'Yelahanka Rural' },
        { id: 'v12', name: 'Rajajinagar Cluster' }
      ]
    };
  }
  
  if (pin === '600001' || pin.startsWith('600')) {
    return {
      state: 'Tamil Nadu',
      district: 'Chennai',
      mandal: 'Fort St. George Mandal',
      villages: [
        { id: 'v13', name: 'Mylapore Village' },
        { id: 'v14', name: 'Adyar Rural' },
        { id: 'v15', name: 'T-Nagar Sector' },
        { id: 'v16', name: 'Velachery Village' }
      ]
    };
  }

  // Generic fallback if not matching above ranges
  return {
    state: 'Andhra Pradesh',
    district: 'Anantapur',
    mandal: 'Chennekothapalli Mandal',
    villages: [
      { id: 'v1', name: 'Ramapuram' },
      { id: 'v17', name: 'Somalapuram' },
      { id: 'v18', name: 'Vasanthapuram' },
      { id: 'v19', name: 'Gooty Rural' }
    ]
  };
};
