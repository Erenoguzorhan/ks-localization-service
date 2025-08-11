const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//For these tests to work we need to export GetUserLanguagePreferenceRestController also from file getuserlanguagepreference.js
describe("GetUserLanguagePreferenceRestController", () => {
  let GetUserLanguagePreferenceRestController, getUserLanguagePreference;
  let GetUserLanguagePreferenceManagerStub, processRequestStub;
  let req, res, next;

  beforeEach(() => {
    req = { requestId: "req-456" };
    res = {
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };
    next = sinon.stub();

    // Stub for GetUserLanguagePreferenceManager constructor
    GetUserLanguagePreferenceManagerStub = sinon.stub();

    // Stub for processRequest inherited from RestController
    processRequestStub = sinon.stub();

    // Proxyquire module under test with mocks
    ({ GetUserLanguagePreferenceRestController, getUserLanguagePreference } =
      proxyquire(
        "../../../src/controllers-layer/rest-layer/main/userLanguagePreference/get-userlanguagepreference.js",
        {
          serviceCommon: {
            HexaLogTypes: {},
            hexaLogger: { insertInfo: sinon.stub(), insertError: sinon.stub() },
          },
          managers: {
            GetUserLanguagePreferenceManager:
              GetUserLanguagePreferenceManagerStub,
          },
          "../../LocalizationServiceRestController": class {
            constructor(name, routeName, _req, _res, _next) {
              this.name = name;
              this.routeName = routeName;
              this._req = _req;
              this._res = _res;
              this._next = _next;
              this.processRequest = processRequestStub;
            }
          },
        },
      ));
  });

  afterEach(() => {
    sinon.restore();
  });

  describe("GetUserLanguagePreferenceRestController class", () => {
    it("should extend RestController with correct values", () => {
      const controller = new GetUserLanguagePreferenceRestController(
        req,
        res,
        next,
      );

      expect(controller.name).to.equal("getUserLanguagePreference");
      expect(controller.routeName).to.equal("getuserlanguagepreference");
      expect(controller.dataName).to.equal("userLanguagePreference");
      expect(controller.crudType).to.equal("get");
      expect(controller.status).to.equal(200);
      expect(controller.httpMethod).to.equal("GET");
    });

    it("should create GetUserLanguagePreferenceManager in createApiManager()", () => {
      const controller = new GetUserLanguagePreferenceRestController(
        req,
        res,
        next,
      );
      controller._req = req;

      controller.createApiManager();

      expect(
        GetUserLanguagePreferenceManagerStub.calledOnceWithExactly(req, "rest"),
      ).to.be.true;
    });
  });

  describe("getUserLanguagePreference function", () => {
    it("should create instance and call processRequest", async () => {
      await getUserLanguagePreference(req, res, next);

      expect(processRequestStub.calledOnce).to.be.true;
    });
  });
});
