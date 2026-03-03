export interface UserAddress {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string,
    lng: string
  }
}

export interface UserCompany {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface UserType {
  id: number;
  name: string;
  username: string;
  email: string;
  address: UserAddress;
  phone: string;
  website: string;
  company: UserCompany;
  status: 'online' | 'offline';
}

export interface MessageType {
  id: string;
  text: string;
  sender: 'me' | 'other';
  timestamp: Date;
  isNew?: boolean;
}

export interface ChatType {
  id: number;
  user: UserType;
  lastMessage: string;
  messages: MessageType[];
  unreadCount: number;
}