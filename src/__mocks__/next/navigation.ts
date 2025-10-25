module.exports = {
  useRouter: jest.fn(),
  usePathname: jest.fn().mockReturnValue('/'),
  useSearchParams: jest.fn().mockReturnValue({
    entries: jest.fn().mockReturnValue(''),
    toString: jest.fn().mockReturnValue('limit=10&offset=0'),
  }),
};
