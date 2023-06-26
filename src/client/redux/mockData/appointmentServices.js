export const services = {
  serviceGroupId: 48,
  serviceGroupName: "Body treatments",
  description: "string",
  displayName: "string",
  orgClientId: 0,
  services: [
    {
      serviceGroupName: "Body treatments",
      serviceId: 2,
      parent: 48,
      isAvailableInServicePackage: true,
      serviceName: "waxing",
      displayName: "string",
      eventServiceType: "string",
      services: [
        {
          serviceId: 3,
          serviceName: "face and neck waxing",
          parent: 2,
          displayName: "string",
          eventServiceType: "string",
          services: [
            {
              serviceId: 4,
              serviceName: "Eyebrow shaping",
              parent: 3,
              displayName: "string",
              eventServiceType: "string"
            }
          ]
        }
      ]
    }
  ],
  createdOn: "2023-06-22T06:20:07.761Z",
  modifiedOn: "2023-06-22T06:20:07.761Z",
  createdBy: "string",
  modifiedBy: "string",
  colorCode: "string",
  iconURL: "string",
  isActive: true,
  topLevelParent: 0,
  immediateParent: 0
};
