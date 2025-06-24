import { faker } from "@faker-js/faker";

export const salesDoctorRequestBody = () => {
  return {
    name: faker.person.fullName(),
    speciality: faker.helpers.arrayElement([
      "General",
      "Cardiology",
      "Neurology",
      "Pediatrics",
    ]),
    address: faker.location.streetAddress(),
    doctorHospital: faker.company.name(),
    licenceNumber: faker.string.alphanumeric(8),
    pincode: faker.location.zipCode(),
    qualification: faker.helpers.arrayElement([
      "MBBS",
      "MD",
      "MS",
      "MDS",
      "MCH",
    ]),
    phone: faker.phone.number(),
  };
};
