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

export const GET_UNIVERSITIES = gql`
  query Universities {
    universities {
      name
      street
      status {
        date
        status
      }
    }
  }
`;
