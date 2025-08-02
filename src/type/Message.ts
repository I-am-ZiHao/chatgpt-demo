export type Message = {
  content: string;
  role: 'user' | 'AI';
};

export type Chat = {
  id: string;
  title: string;
  messages: Message[];
};
