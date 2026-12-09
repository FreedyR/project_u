import { gql } from "@apollo/client";

export const GET_COURSES = gql`
  query Courses {
    courses {
      name
      type
      signed
    }
  }
`;
export const GET_COURSE_TYPES = gql`
  query Query {
    courseTypes
  }
`;

export const GET_LOCATIONS = gql`
  query Locations {
    locations {
      accomodations {
        name
      }
      universities {
        name
      }
    }
  }
`;

export const GET_ACCOMODATIONS = gql`
  query Accomodations {
    accomodations {
      name
      street
      status {
        date
        status
      }
    }
  }
`;
