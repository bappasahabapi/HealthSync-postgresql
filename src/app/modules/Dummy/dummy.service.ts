

export const DummySerivce = {
  async demoUser() {
    console.log('dummy service calling')
    return {
      message: "Dummy User Created of Class based pattern",
    };
  },
  async testUser() {
    return {
      message: "Test User Created",
    };
  },
};
