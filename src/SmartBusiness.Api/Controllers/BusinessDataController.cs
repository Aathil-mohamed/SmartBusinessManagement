using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartBusiness.Domain.Entities;
using SmartBusiness.Infrastructure.Persistence;

namespace SmartBusiness.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BusinessDataController : ControllerBase
    {
        private readonly SmartBusinessDbContext _context;

        public BusinessDataController(SmartBusinessDbContext context)
        {
            _context = context;
        }

        [HttpGet("stats")]
        public async Task<IActionResult> GetDashboardStats()
        {
            var totalInvoices = await _context.Invoices.ToListAsync();
            var totalRevenue = totalInvoices.Sum(i => i.TotalAmountLkr);
            var totalVat = totalInvoices.Sum(i => i.VatAmountLkr);

            var totalLeads = await _context.Leads.CountAsync();
            var pipelineValue = await _context.Leads.SumAsync(l => l.EstimatedValueLkr);

            var lowStockCount = await _context.Products.CountAsync(p => p.QuantityInStock <= p.ReorderLevel);
            var totalProducts = await _context.Products.CountAsync();

            var totalEmployees = await _context.Employees.CountAsync();
            var totalUsers = await _context.Users.CountAsync();

            var roleCounts = await _context.Users
                .GroupBy(u => u.Role)
                .Select(g => new { Role = g.Key, Count = g.Count() })
                .ToDictionaryAsync(x => x.Role, x => x.Count);

            var expensesTotal = await _context.Expenses.SumAsync(e => e.AmountLkr);

            return Ok(new
            {
                success = true,
                data = new
                {
                    totalRevenueLkr = totalRevenue,
                    totalVatLkr = totalVat,
                    invoiceCount = totalInvoices.Count,
                    totalLeadsCount = totalLeads,
                    pipelineValueLkr = pipelineValue,
                    lowStockCount = lowStockCount,
                    totalProductsCount = totalProducts,
                    totalEmployeesCount = totalEmployees,
                    totalUsersCount = totalUsers,
                    totalExpensesLkr = expensesTotal,
                    netIncomeLkr = totalRevenue - expensesTotal,
                    userRoleCounts = roleCounts
                }
            });
        }

        // --- INVOICES ---
        [HttpGet("invoices")]
        public async Task<IActionResult> GetInvoices()
        {
            var invoices = await _context.Invoices
                .Include(i => i.Customer)
                .OrderByDescending(i => i.CreatedAt)
                .Select(i => new
                {
                    id = i.InvoiceNumber,
                    customer = i.Customer != null ? i.Customer.Name : "Walk-in Customer",
                    district = i.Customer != null ? i.Customer.District : "Colombo",
                    amount = i.TotalAmountLkr,
                    vat = i.VatAmountLkr,
                    totalWithVat = i.TotalAmountLkr + i.VatAmountLkr,
                    status = i.Status,
                    date = i.IssueDate.ToString("yyyy-MM-dd")
                })
                .ToListAsync();

            return Ok(invoices);
        }

        [HttpPost("invoices")]
        public async Task<IActionResult> CreateInvoice([FromBody] CreateInvoiceRequest request)
        {
            var customer = await _context.Customers.FirstOrDefaultAsync(c => c.Name == request.CustomerName);
            if (customer == null)
            {
                customer = new Customer
                {
                    Name = request.CustomerName,
                    District = string.IsNullOrEmpty(request.District) ? "Colombo" : request.District,
                    Email = $"{request.CustomerName.ToLower().Replace(" ", "")}@domain.lk"
                };
                _context.Customers.Add(customer);
                await _context.SaveChangesAsync();
            }

            var subtotal = request.Amount;
            var vatAmount = Math.Round(subtotal * 0.18m, 2);

            var invoice = new Invoice
            {
                InvoiceNumber = $"INV-LK-2026-{Random.Shared.Next(100, 999)}",
                CustomerId = customer.Id,
                TotalAmountLkr = subtotal,
                VatAmountLkr = vatAmount,
                Status = string.IsNullOrEmpty(request.Status) ? "Paid" : request.Status,
                IssueDate = DateTime.UtcNow
            };

            _context.Invoices.Add(invoice);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, invoiceId = invoice.InvoiceNumber });
        }

        // --- PRODUCTS ---
        [HttpGet("products")]
        public async Task<IActionResult> GetProducts()
        {
            var products = await _context.Products
                .OrderBy(p => p.SKU)
                .Select(p => new
                {
                    id = p.SKU,
                    name = p.Name,
                    category = p.Category,
                    price = p.UnitPriceLkr,
                    cost = p.CostPriceLkr,
                    stock = p.QuantityInStock,
                    status = p.QuantityInStock <= p.ReorderLevel ? "Low Stock" : "In Stock"
                })
                .ToListAsync();

            return Ok(products);
        }

        [HttpPost("products")]
        public async Task<IActionResult> CreateProduct([FromBody] CreateProductRequest request)
        {
            var product = new Product
            {
                SKU = string.IsNullOrEmpty(request.SKU) ? $"SKU-LK-{Random.Shared.Next(1000, 9999)}" : request.SKU,
                Name = request.Name,
                Category = request.Category,
                UnitPriceLkr = request.Price,
                CostPriceLkr = request.Cost,
                QuantityInStock = request.Stock,
                ReorderLevel = request.ReorderLevel > 0 ? request.ReorderLevel : 5,
                Barcode = Random.Shared.Next(100000000, 999999999).ToString()
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, sku = product.SKU });
        }

        // --- EMPLOYEES ---
        [HttpGet("employees")]
        public async Task<IActionResult> GetEmployees()
        {
            var employees = await _context.Employees
                .OrderBy(e => e.EmployeeCode)
                .Select(e => new
                {
                    code = e.EmployeeCode,
                    name = $"{e.FirstName} {e.LastName}",
                    nic = e.NicNumber,
                    department = e.Department,
                    position = e.Position,
                    salary = e.BasicSalaryLkr,
                    location = "Head Office (Colombo)"
                })
                .ToListAsync();

            return Ok(employees);
        }

        [HttpPost("employees")]
        public async Task<IActionResult> CreateEmployee([FromBody] CreateEmployeeRequest request)
        {
            var emp = new Employee
            {
                EmployeeCode = string.IsNullOrEmpty(request.Code) ? $"EMP-00{Random.Shared.Next(10, 99)}" : request.Code,
                FirstName = request.FirstName,
                LastName = request.LastName,
                NicNumber = request.Nic,
                Department = request.Department,
                Position = request.Position,
                BasicSalaryLkr = request.Salary,
                Email = $"{request.FirstName.ToLower()}.{request.LastName.ToLower()}@lankaenterprise.lk",
                DateOfJoining = DateTime.UtcNow
            };

            _context.Employees.Add(emp);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, code = emp.EmployeeCode });
        }

        // --- LEADS ---
        [HttpGet("leads")]
        public async Task<IActionResult> GetLeads()
        {
            var leads = await _context.Leads
                .OrderByDescending(l => l.CreatedAt)
                .Select(l => new
                {
                    id = l.Id,
                    title = l.Title,
                    company = l.CompanyName,
                    contact = l.ContactName,
                    email = l.Email,
                    phone = l.Phone,
                    value = l.EstimatedValueLkr,
                    status = l.Status
                })
                .ToListAsync();

            return Ok(leads);
        }

        [HttpPost("leads")]
        public async Task<IActionResult> CreateLead([FromBody] CreateLeadRequest request)
        {
            var lead = new Lead
            {
                Title = request.Title,
                CompanyName = request.Company,
                ContactName = request.Contact,
                Email = request.Email,
                Phone = request.Phone,
                EstimatedValueLkr = request.Value,
                Status = string.IsNullOrEmpty(request.Status) ? "New" : request.Status
            };

            _context.Leads.Add(lead);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, id = lead.Id });
        }

        // --- EXPENSES ---
        [HttpGet("expenses")]
        public async Task<IActionResult> GetExpenses()
        {
            var expenses = await _context.Expenses
                .OrderByDescending(e => e.ExpenseDate)
                .Select(e => new
                {
                    id = e.Id,
                    title = e.Title,
                    category = e.Category,
                    amount = e.AmountLkr,
                    refNo = e.ReferenceNumber,
                    date = e.ExpenseDate.ToString("yyyy-MM-dd")
                })
                .ToListAsync();

            return Ok(expenses);
        }

        [HttpPost("expenses")]
        public async Task<IActionResult> CreateExpense([FromBody] CreateExpenseRequest request)
        {
            var exp = new Expense
            {
                Title = request.Title,
                Category = request.Category,
                AmountLkr = request.Amount,
                ReferenceNumber = $"EXP-LK-{Random.Shared.Next(1000, 9999)}",
                ExpenseDate = DateTime.UtcNow
            };

            _context.Expenses.Add(exp);
            await _context.SaveChangesAsync();

            return Ok(new { success = true, id = exp.Id });
        }

        // --- SYSTEM USERS LIST FOR ADMIN ---
        [HttpGet("users")]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _context.Users
                .OrderBy(u => u.Role)
                .Select(u => new
                {
                    username = u.Username,
                    fullName = u.FullName,
                    email = u.Email,
                    role = u.Role,
                    createdAt = u.CreatedAt.ToString("yyyy-MM-dd")
                })
                .ToListAsync();

            return Ok(users);
        }
    }

    public class CreateInvoiceRequest
    {
        public string CustomerName { get; set; } = string.Empty;
        public string District { get; set; } = "Colombo";
        public decimal Amount { get; set; }
        public string Status { get; set; } = "Paid";
    }

    public class CreateProductRequest
    {
        public string SKU { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Category { get; set; } = "Hardware";
        public decimal Price { get; set; }
        public decimal Cost { get; set; }
        public int Stock { get; set; }
        public int ReorderLevel { get; set; } = 5;
    }

    public class CreateEmployeeRequest
    {
        public string Code { get; set; } = string.Empty;
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Nic { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public string Position { get; set; } = string.Empty;
        public decimal Salary { get; set; }
    }

    public class CreateLeadRequest
    {
        public string Title { get; set; } = string.Empty;
        public string Company { get; set; } = string.Empty;
        public string Contact { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public decimal Value { get; set; }
        public string Status { get; set; } = "New";
    }

    public class CreateExpenseRequest
    {
        public string Title { get; set; } = string.Empty;
        public string Category { get; set; } = "General";
        public decimal Amount { get; set; }
    }
}
