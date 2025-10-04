/**
 * name : trips.js
 * author : Vishnu Das V.P
 * created-date : 04-Oct-2025
 * Description : Schema for trips or travel packages.
 */

module.exports = {
	name: 'journeys',
	schema: {
		title: {
			type: String,
			required: true,
			index: true,
		},

		location: {
			type: String,
			required: true,
			index: true,
		},

		price: {
			type: Number,
			required: true,
		},

		type: {
			type: String, // e.g., "adventure", "family", "honeymoon", etc.
			index: true,
		},

		startDate: {
			type: Date,
			required: true,
		},

		endDate: {
			type: Date,
			required: true,
		},

		seatAvailability: {
			type: Object,
			default: {
				total: 0,
				available: 0,
			},
			validate: {
				validator: function (v) {
					// Ensure available is never greater than total
					return v.available <= v.total;
				},
				message: 'Available seats cannot exceed total seats.',
			},
		},


		description: {
			type: String,
		},

		attachments: [
			{
				name: String,
				url: String,
				type: String, // e.g., image, pdf, video
			},
		],

		rating: {
			type: Number,
			min: 0,
			max: 5,
			default: 0,
		},

		createdBy: {
			type: String,
			default: 'SYSTEM',
			index: true,
		},

		updatedBy: {
			type: String,
			default: 'SYSTEM',
		},

		status: {
			type: String,
			enum: ['scheduled', 'inProgress', 'completed'],
			default: 'scheduled',
			index: true,
		},

		tenantId: {
			type: String,
			required: true,
			index: true,
		},

		orgId: {
			type: String,
			required: true,
			index: true,
		},
	},

	compoundIndex: [
		{
			name: { title: 1, tenantId: 1 },
			indexType: { unique: true },
		},
	],
};
