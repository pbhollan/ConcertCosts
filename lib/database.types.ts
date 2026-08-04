export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      concerts: {
        Row: {
          id: string;
          user_id: string;
          concert_name: string;
          artist: string;
          venue: string;
          city: string;
          state: string;
          concert_date: string;
          distance_from_home: number | null;
          hours_at_event: number;
          ticket_cost: number;
          ticket_fees: number;
          parking_cost: number;
          food_drink_cost: number;
          merchandise_cost: number;
          lodging_cost: number;
          travel_cost: number;
          other_cost: number;
          fun_rating: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          concert_name: string;
          artist: string;
          venue: string;
          city: string;
          state: string;
          concert_date: string;
          distance_from_home?: number | null;
          hours_at_event: number;
          ticket_cost?: number;
          ticket_fees?: number;
          parking_cost?: number;
          food_drink_cost?: number;
          merchandise_cost?: number;
          lodging_cost?: number;
          travel_cost?: number;
          other_cost?: number;
          fun_rating: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          concert_name?: string;
          artist?: string;
          venue?: string;
          city?: string;
          state?: string;
          concert_date?: string;
          distance_from_home?: number | null;
          hours_at_event?: number;
          ticket_cost?: number;
          ticket_fees?: number;
          parking_cost?: number;
          food_drink_cost?: number;
          merchandise_cost?: number;
          lodging_cost?: number;
          travel_cost?: number;
          other_cost?: number;
          fun_rating?: number;
          notes?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};

export type Concert = Database["public"]["Tables"]["concerts"]["Row"];
export type ConcertInsert = Database["public"]["Tables"]["concerts"]["Insert"];
